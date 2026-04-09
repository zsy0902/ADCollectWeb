import request from "./request";

import type { ApiEnvelope, AuthPayload, RegisterPayload, User } from "../types";

interface AuthResponse {
  token: string;
  user: User;
}

export const login = async (payload: AuthPayload) => {
  const response = await request.post<ApiEnvelope<AuthResponse>>("/auth/login", payload);
  return response.data.data;
};

export const register = async (payload: RegisterPayload) => {
  const response = await request.post<ApiEnvelope<{ user: User }>>("/auth/register", payload);
  return response.data.data;
};

export const getMe = async () => {
  const response = await request.get<ApiEnvelope<{ user: User }>>("/auth/me");
  return response.data.data.user;
};

