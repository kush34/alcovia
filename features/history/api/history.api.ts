import { api } from "@/lib/api";

export async function fetchHistoryApi(
  filter?: "today" | "week" | "month",
  signal?: AbortSignal
) {
  const response = await api.get(
    "/students/stu_01/sessions",
    {
      signal,
      params: {
        limit: 50,
        filter,
      },
    }
  );

  return response.data.data;
}