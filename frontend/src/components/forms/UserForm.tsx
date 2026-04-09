import { useCallback, useEffect, useMemo, useState } from "react";

import { ApiError } from "../../api/request";
import { createUser, getUserById, updateUser } from "../../api/users";
import { useAppState } from "../../hooks/useAppState";
import type { User, UserFormPayload } from "../../types";

interface UserFormProps {
  mode?: "create" | "edit";
  targetUserId?: string;
  initialUser?: User;
  submitText?: string;
  compact?: boolean;
  onSaved?: (user: User) => void;
}

const emptyForm = {
  id: "",
  password: "",
  name: "",
  gender: "",
  age: "",
  phonenumber: "",
  education: "",
  workout: "",
  readnwrite: "",
  sleeping: "",
  smoking: "",
  quitsmoke: "",
  smokedeep: "",
  salary: "",
  diet: "",
  environment: "",
  ADhistory: "",
  disease: "",
  TBI: "",
};

const toText = (value?: string | null) => value ?? "";

const mapUserToForm = (user: User) => ({
  ...emptyForm,
  id: toText(user.id),
  name: toText(user.name),
  gender: toText(user.gender),
  age: toText(user.age),
  phonenumber: toText(user.phonenumber),
  education: toText(user.education),
  workout: toText(user.workout),
  readnwrite: toText(user.readnwrite),
  sleeping: toText(user.sleeping),
  smoking: toText(user.smoking),
  quitsmoke: toText(user.quitsmoke),
  smokedeep: toText(user.smokedeep),
  salary: toText(user.salary),
  diet: toText(user.diet),
  environment: toText(user.environment),
  ADhistory: toText(user.ADhistory),
  disease: toText(user.disease),
  TBI: toText(user.TBI),
});

const EDUCATION_OPTIONS = ["", "无学历", "小学", "初中", "高中", "本科", "硕士", "博士及以上"];
const SALARY_OPTIONS = ["", "无收入", "1-3000元", "3001-6000元", "6001-10000元", "10001-20000元", "20000元以上"];
const SLEEP_OPTIONS = ["", "<6h", "6-8h", "8-10h", ">10h"];
const FREQUENCY_OPTIONS = ["", "不锻炼", "每月1-2次", "每周1-2次", "每周3-5次", "几乎每天"];
const SMOKING_OPTIONS = ["", "从未吸烟", "已经戒烟", "仍在吸烟"];
const QUIT_OPTIONS = ["", "少于1年", "1-5年", "5年以上"];
const SMOKE_LEVEL_OPTIONS = ["", "1-10支", "11-20支", "21-30支", "超过30支"];
const DIET_OPTIONS = ["", "饮食健康", "饮食单一", "饮食不规律", "高糖高脂", "其他不健康饮食"];
const ENV_OPTIONS = ["", "绿化良好，有健康设施", "绿化一般，有部分健康设施", "绿化较少，无健康设施", "无绿化，无健康设施"];

const UserForm = ({
  mode = "edit",
  targetUserId,
  initialUser,
  submitText,
  compact = false,
  onSaved,
}: UserFormProps) => {
  const { state, setLoading } = useAppState();

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resolvedUserId = targetUserId || state.auth.user?.id || "";
  const isCreate = mode === "create";

  useEffect(() => {
    if (initialUser) {
      setForm((prev) => ({ ...prev, ...mapUserToForm(initialUser), password: "" }));
      return;
    }

    if (!resolvedUserId || isCreate) {
      if (isCreate) {
        setForm(emptyForm);
      }
      return;
    }

    let cancelled = false;
    const loadUser = async () => {
      setLoading(true);
      try {
        const user = await getUserById(resolvedUserId);
        if (!cancelled) {
          setForm((prev) => ({ ...prev, ...mapUserToForm(user), password: "" }));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "用户信息加载失败");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadUser();

    return () => {
      cancelled = true;
    };
  }, [initialUser, isCreate, resolvedUserId, setLoading]);

  const smokingMode = form.smoking;

  const handleChange = useCallback(
    (field: keyof typeof form, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [setForm],
  );

  const formTitle = useMemo(() => {
    if (isCreate) return "新增用户";
    return compact ? "编辑用户" : "用户信息";
  }, [compact, isCreate]);

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError("");
      setSuccess("");
      setLoading(true);

      const payload: UserFormPayload = {
        id: form.id,
        password: form.password || undefined,
        name: form.name || undefined,
        gender: form.gender || undefined,
        age: form.age || undefined,
        phonenumber: form.phonenumber || undefined,
        education: form.education || undefined,
        workout: form.workout || undefined,
        readnwrite: form.readnwrite || undefined,
        sleeping: form.sleeping || undefined,
        smoking: form.smoking || undefined,
        quitsmoke: form.quitsmoke || undefined,
        smokedeep: form.smokedeep || undefined,
        salary: form.salary || undefined,
        diet: form.diet || undefined,
        environment: form.environment || undefined,
        ADhistory: form.ADhistory || undefined,
        disease: form.disease || undefined,
        TBI: form.TBI || undefined,
      };

      try {
        const user = isCreate
          ? await createUser(payload)
          : await updateUser(resolvedUserId || form.id, {
              ...payload,
              id: undefined,
            });

        setSuccess(isCreate ? "用户创建成功" : "用户信息保存成功");
        onSaved?.(user);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : "保存失败，请重试");
      } finally {
        setLoading(false);
      }
    },
    [form, isCreate, onSaved, resolvedUserId, setLoading],
  );

  return (
    <section className={compact ? "panel-card compact" : "panel-card"}>
      <h2>{formTitle}</h2>
      <form onSubmit={onSubmit} className="grid-form">
        <label>
          账号
          <input
            value={form.id}
            onChange={(e) => handleChange("id", e.target.value)}
            disabled={!isCreate}
            required
          />
        </label>
        {isCreate && (
          <label>
            初始密码
            <input
              type="password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="默认可留空，后端将使用 11111111"
            />
          </label>
        )}
        <label>
          姓名
          <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} required />
        </label>
        <label>
          电话
          <input
            value={form.phonenumber}
            onChange={(e) => handleChange("phonenumber", e.target.value)}
            pattern="[0-9]{11}"
          />
        </label>
        <label>
          出生日期
          <input type="date" value={form.age || ""} onChange={(e) => handleChange("age", e.target.value)} />
        </label>
        <label>
          性别
          <select value={form.gender || ""} onChange={(e) => handleChange("gender", e.target.value)}>
            <option value="">请选择</option>
            <option value="男">男</option>
            <option value="女">女</option>
          </select>
        </label>
        <label>
          学历
          <select value={form.education || ""} onChange={(e) => handleChange("education", e.target.value)}>
            {EDUCATION_OPTIONS.map((option) => (
              <option key={option || "empty-education"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          月收入
          <select value={form.salary || ""} onChange={(e) => handleChange("salary", e.target.value)}>
            {SALARY_OPTIONS.map((option) => (
              <option key={option || "empty-salary"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          睡眠时长
          <select value={form.sleeping || ""} onChange={(e) => handleChange("sleeping", e.target.value)}>
            {SLEEP_OPTIONS.map((option) => (
              <option key={option || "empty-sleep"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          锻炼频率
          <select value={form.workout || ""} onChange={(e) => handleChange("workout", e.target.value)}>
            {FREQUENCY_OPTIONS.map((option) => (
              <option key={option || "empty-workout"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          读写频率
          <select value={form.readnwrite || ""} onChange={(e) => handleChange("readnwrite", e.target.value)}>
            {FREQUENCY_OPTIONS.map((option) => (
              <option key={option || "empty-read"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          吸烟情况
          <select value={form.smoking || ""} onChange={(e) => handleChange("smoking", e.target.value)}>
            {SMOKING_OPTIONS.map((option) => (
              <option key={option || "empty-smoking"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        {smokingMode === "已经戒烟" && (
          <label>
            戒烟时长
            <select value={form.quitsmoke || ""} onChange={(e) => handleChange("quitsmoke", e.target.value)}>
              {QUIT_OPTIONS.map((option) => (
                <option key={option || "empty-quit"} value={option}>
                  {option || "请选择"}
                </option>
              ))}
            </select>
          </label>
        )}
        {smokingMode === "仍在吸烟" && (
          <label>
            日吸烟量
            <select value={form.smokedeep || ""} onChange={(e) => handleChange("smokedeep", e.target.value)}>
              {SMOKE_LEVEL_OPTIONS.map((option) => (
                <option key={option || "empty-smokedeep"} value={option}>
                  {option || "请选择"}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          饮食情况
          <select value={form.diet || ""} onChange={(e) => handleChange("diet", e.target.value)}>
            {DIET_OPTIONS.map((option) => (
              <option key={option || "empty-diet"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          环境条件
          <select value={form.environment || ""} onChange={(e) => handleChange("environment", e.target.value)}>
            {ENV_OPTIONS.map((option) => (
              <option key={option || "empty-environment"} value={option}>
                {option || "请选择"}
              </option>
            ))}
          </select>
        </label>
        <label>
          AD 家族史
          <select value={form.ADhistory || ""} onChange={(e) => handleChange("ADhistory", e.target.value)}>
            <option value="">请选择</option>
            <option value="是">是</option>
            <option value="否">否</option>
          </select>
        </label>
        <label>
          心血管疾病
          <select value={form.disease || ""} onChange={(e) => handleChange("disease", e.target.value)}>
            <option value="">请选择</option>
            <option value="是">是</option>
            <option value="否">否</option>
          </select>
        </label>
        <label>
          脑外伤史
          <select value={form.TBI || ""} onChange={(e) => handleChange("TBI", e.target.value)}>
            <option value="">请选择</option>
            <option value="是">是</option>
            <option value="否">否</option>
          </select>
        </label>
        {error && <p className="error-text full-row">{error}</p>}
        {success && <p className="success-text full-row">{success}</p>}
        <button type="submit" className="primary-btn full-row">
          {submitText || (isCreate ? "创建用户" : "保存信息")}
        </button>
      </form>
    </section>
  );
};

export default UserForm;

