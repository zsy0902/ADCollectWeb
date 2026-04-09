import request from "./request";

import type { ApiEnvelope, TestHistoryItem } from "../types";

interface HistoryResponse {
  items: TestHistoryItem[];
  total: number;
}

const withUserParam = (userId?: string) => ({
  params: userId ? { userId } : undefined,
});

export const fetchPicHistory = async (userId?: string) => {
  const response = await request.get<ApiEnvelope<HistoryResponse>>("/tests/pic/history", withUserParam(userId));
  return response.data.data;
};

export const fetchMMSEHistory = async (userId?: string) => {
  const response = await request.get<ApiEnvelope<HistoryResponse>>("/tests/mmse/history", withUserParam(userId));
  return response.data.data;
};

export const fetchMoCAHistory = async (userId?: string) => {
  const response = await request.get<ApiEnvelope<HistoryResponse>>("/tests/moca/history", withUserParam(userId));
  return response.data.data;
};
