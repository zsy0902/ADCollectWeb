import request from "./request";

import type { ApiEnvelope } from "../types";

interface UploadAudioResponse {
  recordId: number;
}

export const uploadAudio = async (payload: FormData) => {
  const response = await request.post<ApiEnvelope<UploadAudioResponse>>("/audio/upload", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data.data;
};

