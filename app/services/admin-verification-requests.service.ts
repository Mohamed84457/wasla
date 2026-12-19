import { api } from "@/app/lib/axios";
import {
  pendingVerificationRequestsRequest,
  rejectProviderVerificationRequest,
} from "../types/verification-requests";

const verificationsRequests = {
  getPendingProviders: (queries: pendingVerificationRequestsRequest) =>
    api.get("/api/admin/providers/applications", {
      params: queries,
    }),
  approveProvider: (id: string) =>
    api.post(`/api/admin/providers/${id}/approve`),
  rejectProvider: (data: rejectProviderVerificationRequest) =>
    api.post(`/api/admin/providers/${data.id}/reject`, {
      reason: data.reason,
    }),
};

export default verificationsRequests;
