import request from "./request";

import type { ApiEnvelope, FilterState, User, UserFormPayload } from "../types";

export const fetchUsers = async (filters: Partial<FilterState>) => {
  const response = await request.get<ApiEnvelope<{ items: User[]; total: number }>>("/users", {
    params: {
      q: filters.query || undefined,
      gender: filters.gender || undefined,
      education: filters.education || undefined,
      smoking: filters.smoking || undefined,
    },
  });
  return response.data.data;
};

export const getUserById = async (userId: string) => {
  const response = await request.get<ApiEnvelope<{ user: User }>>(`/users/${userId}`);
  return response.data.data.user;
};

export const createUser = async (payload: UserFormPayload) => {
  const response = await request.post<ApiEnvelope<{ user: User }>>("/users", payload);
  return response.data.data.user;
};

export const updateUser = async (userId: string, payload: Partial<UserFormPayload>) => {
  const response = await request.put<ApiEnvelope<{ user: User }>>(`/users/${userId}`, payload);
  return response.data.data.user;
};

export const deleteUser = async (userId: string) => {
  await request.delete(`/users/${userId}`);
};

