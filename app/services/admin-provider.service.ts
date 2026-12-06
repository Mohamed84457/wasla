import { api } from "@/app/lib/axios";

export const getPendingProviders = (
  page: number = 1,
  pageSize: number = 20
) => {
  return api.get("/api/admin/providers/pending", {
    params: { page, pageSize },
  });
};

export const approveProvider = (providerId: string) => {
  return api.post(
    `/api/admin/providers/${providerId}/approve`
  );
};

export const rejectProvider = (
  providerId: string,
  reason: string
) => {
  return api.post(
    `/api/admin/providers/${providerId}/reject`,
    { reason }
  );
};