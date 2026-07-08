import { api } from "@/lib/api";

export const getSession = async (
  studentId: string,
  sessionId: string
) => {
  const { data } = await api.get(
    `/students/${studentId}/sessions/${sessionId}`
  );

  return data;
};