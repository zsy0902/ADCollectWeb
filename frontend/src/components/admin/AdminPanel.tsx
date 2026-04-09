import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";

import { ApiError } from "../../api/request";
import { fetchMMSEHistory, fetchMoCAHistory, fetchPicHistory } from "../../api/tests";
import { deleteUser, fetchUsers, getUserById } from "../../api/users";
import { useAppState } from "../../hooks/useAppState";
import type { TestHistoryItem, User } from "../../types";

const LazyUserForm = lazy(() => import("../forms/UserForm"));

type HistoryBundle = {
  pic: TestHistoryItem[];
  mmse: TestHistoryItem[];
  moca: TestHistoryItem[];
};

const emptyHistory: HistoryBundle = {
  pic: [],
  mmse: [],
  moca: [],
};

const beijingFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const formatStartTimeToBeijing = (startTime?: string | null) => {
  if (!startTime) return "-";
  const normalized = startTime.includes("T") ? startTime : startTime.replace(" ", "T");
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return startTime;
  return beijingFormatter.format(parsed);
};

const AdminPanel = () => {
  const { state, setFilters, setLoading } = useAppState();

  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [creating, setCreating] = useState(false);

  const [viewingUser, setViewingUser] = useState<User | null>(null);
  const [viewLoading, setViewLoading] = useState(false);
  const [viewError, setViewError] = useState("");
  const [viewHistory, setViewHistory] = useState<HistoryBundle>(emptyHistory);

  useEffect(() => {
    let cancelled = false;
    const loadUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const result = await fetchUsers(state.filters);
        if (!cancelled) {
          setUsers(result.items);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load users.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadUsers();

    return () => {
      cancelled = true;
    };
  }, [refreshKey, setLoading, state.filters]);

  const onDelete = useCallback(
    async (userId: string) => {
      const allow = window.confirm(`Confirm delete user ${userId}?`);
      if (!allow) return;

      setLoading(true);
      try {
        await deleteUser(userId);
        setRefreshKey((prev) => prev + 1);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : "Delete failed.");
      } finally {
        setLoading(false);
      }
    },
    [setLoading],
  );

  const closeViewModal = useCallback(() => {
    setViewingUser(null);
    setViewError("");
    setViewHistory(emptyHistory);
  }, []);

  const onView = useCallback(async (userId: string) => {
    setViewLoading(true);
    setViewError("");
    try {
      const [user, picResult, mmseResult, mocaResult] = await Promise.all([
        getUserById(userId),
        fetchPicHistory(userId),
        fetchMMSEHistory(userId),
        fetchMoCAHistory(userId),
      ]);
      setViewingUser(user);
      setViewHistory({
        pic: picResult.items,
        mmse: mmseResult.items,
        moca: mocaResult.items,
      });
    } catch (err) {
      setViewError(err instanceof ApiError ? err.message : "Failed to load detail.");
    } finally {
      setViewLoading(false);
    }
  }, []);

  const userRows = useMemo(
    () =>
      users.map((user) => (
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.gender || "-"}</td>
          <td>{user.age || "-"}</td>
          <td>{user.phonenumber || "-"}</td>
          <td>
            <button className="link-btn" onClick={() => void onView(user.id)}>
              View
            </button>
            <button className="link-btn" onClick={() => setEditingUser(user)}>
              Edit
            </button>
            <button className="link-btn danger" onClick={() => void onDelete(user.id)}>
              Delete
            </button>
          </td>
        </tr>
      )),
    [onDelete, onView, users],
  );

  const infoRows = useMemo(() => {
    if (!viewingUser) return [];
    return [
      ["ID", viewingUser.id],
      ["Name", viewingUser.name],
      ["Gender", viewingUser.gender || "-"],
      ["Birthday", viewingUser.age || "-"],
      ["Phone", viewingUser.phonenumber || "-"],
      ["Education", viewingUser.education || "-"],
      ["Smoking", viewingUser.smoking || "-"],
      ["Diet", viewingUser.diet || "-"],
      ["Environment", viewingUser.environment || "-"],
      ["AD History", viewingUser.ADhistory || "-"],
      ["Disease", viewingUser.disease || "-"],
      ["TBI", viewingUser.TBI || "-"],
    ];
  }, [viewingUser]);

  const renderHistory = useCallback((title: string, items: TestHistoryItem[]) => {
    return (
      <div className="history-block">
        <h4>{title}</h4>
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Start Time (北京时间)</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={3}>No records</td>
              </tr>
            )}
            {items.map((item) => (
              <tr key={`${title}-${item.recordId}`}>
                <td>{item.testDate || "-"}</td>
                <td>{formatStartTimeToBeijing(item.startTime)}</td>
                <td>{item.totalScore || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }, []);

  return (
    <section className="panel-card">
      <div className="admin-header">
        <h2>User Management</h2>
        <button className="primary-btn" onClick={() => setCreating(true)}>
          New User
        </button>
      </div>

      <div className="filter-row">
        <input
          value={state.filters.query}
          onChange={(e) => setFilters({ query: e.target.value })}
          placeholder="Search by user id or name"
        />
        <select value={state.filters.gender} onChange={(e) => setFilters({ gender: e.target.value })}>
          <option value="">Gender (All)</option>
          <option value="男">男</option>
          <option value="女">女</option>
        </select>
        <select value={state.filters.smoking} onChange={(e) => setFilters({ smoking: e.target.value })}>
          <option value="">Smoking (All)</option>
          <option value="从未吸烟">从未吸烟</option>
          <option value="已经戒烟">已经戒烟</option>
          <option value="仍在吸烟">仍在吸烟</option>
        </select>
        <button className="primary-btn" onClick={() => setRefreshKey((prev) => prev + 1)}>
          Refresh
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      <table className="user-table">
        <thead>
          <tr>
            <th>Account</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Birthday</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>{userRows}</tbody>
      </table>

      {(editingUser || creating) && (
        <div className="dialog-mask" onClick={() => (creating ? setCreating(false) : setEditingUser(null))}>
          <div className="dialog-card" onClick={(event) => event.stopPropagation()}>
            <Suspense fallback={<p>Loading form...</p>}>
              {creating ? (
                <LazyUserForm
                  mode="create"
                  compact
                  onSaved={() => {
                    setCreating(false);
                    setRefreshKey((prev) => prev + 1);
                  }}
                />
              ) : (
                <LazyUserForm
                  mode="edit"
                  targetUserId={editingUser?.id}
                  initialUser={editingUser ?? undefined}
                  compact
                  onSaved={() => {
                    setEditingUser(null);
                    setRefreshKey((prev) => prev + 1);
                  }}
                />
              )}
            </Suspense>
          </div>
        </div>
      )}

      {(viewingUser || viewLoading || viewError) && (
        <div className="dialog-mask" onClick={closeViewModal}>
          <div className="dialog-card" onClick={(event) => event.stopPropagation()}>
            <div className="detail-header">
              <h3>User Detail</h3>
              <button className="ghost-btn" type="button" onClick={closeViewModal}>
                Close
              </button>
            </div>
            {viewLoading && <p>Loading user detail...</p>}
            {viewError && <p className="error-text">{viewError}</p>}
            {!viewLoading && viewingUser && (
              <>
                <div className="detail-grid">
                  {infoRows.map(([label, value]) => (
                    <div key={label} className="detail-item">
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
                <div className="history-wrap">
                  {renderHistory("Picture Test", viewHistory.pic)}
                  {renderHistory("MMSE", viewHistory.mmse)}
                  {renderHistory("MoCA", viewHistory.moca)}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminPanel;
