import { useMemo } from "react";

import { useAppState } from "./useAppState";

export const useAuth = () => {
  const { state, setAuth, logout } = useAppState();

  return useMemo(
    () => ({
      auth: state.auth,
      setAuth,
      logout,
    }),
    [logout, setAuth, state.auth],
  );
};

