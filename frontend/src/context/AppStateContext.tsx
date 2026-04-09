import { createContext, type PropsWithChildren, useCallback, useContext, useMemo, useReducer } from "react";

import type { AppState, CollectorTaskState, FilterState, User } from "../types";

const AUTH_STORAGE_KEY = "collectweb_auth";

interface AppStateContextValue {
  state: AppState;
  setAuth: (token: string, user: User | null) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  setCollectorTask: (task: Partial<CollectorTaskState>) => void;
  resetCollectorTask: () => void;
}

type Action =
  | { type: "SET_AUTH"; payload: { token: string; user: User | null } }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_FILTERS"; payload: Partial<FilterState> }
  | { type: "SET_COLLECTOR_TASK"; payload: Partial<CollectorTaskState> }
  | { type: "RESET_COLLECTOR_TASK" };

const defaultState: AppState = {
  auth: {
    token: "",
    user: null,
    isAuthenticated: false,
  },
  loading: false,
  filters: {
    query: "",
    gender: "",
    education: "",
    smoking: "",
  },
  collectorTask: {
    status: "idle",
    testType: "pic",
    duration: 0,
    startTime: "",
  },
};

const readAuthFromStorage = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return defaultState.auth;
    const parsed = JSON.parse(raw) as { token: string; user: User | null };
    if (!parsed.token) return defaultState.auth;
    return {
      token: parsed.token,
      user: parsed.user,
      isAuthenticated: true,
    };
  } catch {
    return defaultState.auth;
  }
};

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "SET_AUTH": {
      const nextAuth = {
        token: action.payload.token,
        user: action.payload.user,
        isAuthenticated: Boolean(action.payload.token),
      };
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ token: nextAuth.token, user: nextAuth.user }),
      );
      return {
        ...state,
        auth: nextAuth,
      };
    }
    case "LOGOUT": {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return {
        ...state,
        auth: defaultState.auth,
      };
    }
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };
    case "SET_FILTERS":
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
      };
    case "SET_COLLECTOR_TASK":
      return {
        ...state,
        collectorTask: {
          ...state.collectorTask,
          ...action.payload,
        },
      };
    case "RESET_COLLECTOR_TASK":
      return {
        ...state,
        collectorTask: defaultState.collectorTask,
      };
    default:
      return state;
  }
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(reducer, {
    ...defaultState,
    auth: readAuthFromStorage(),
  });

  const setAuth = useCallback((token: string, user: User | null) => {
    dispatch({ type: "SET_AUTH", payload: { token, user } });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: "LOGOUT" });
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: "SET_LOADING", payload: loading });
  }, []);

  const setFilters = useCallback((filters: Partial<FilterState>) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  const setCollectorTask = useCallback((task: Partial<CollectorTaskState>) => {
    dispatch({ type: "SET_COLLECTOR_TASK", payload: task });
  }, []);

  const resetCollectorTask = useCallback(() => {
    dispatch({ type: "RESET_COLLECTOR_TASK" });
  }, []);

  const value = useMemo(
    () => ({
      state,
      setAuth,
      logout,
      setLoading,
      setFilters,
      setCollectorTask,
      resetCollectorTask,
    }),
    [logout, resetCollectorTask, setAuth, setCollectorTask, setFilters, setLoading, state],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export const useAppStateContext = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppStateContext must be used within AppStateProvider");
  }
  return context;
};

