import { api } from "../lib/axios";

// types
import type {
  applicationType,
  providerInfoType,
  ProviderType,
  VistorProviderRequest,
  VistorProviderResponse,
} from "@/app/types/provider";

const providerService = {
  getApplication: () => api.get<applicationType>("/api/Providers/application"),
  getProfile: () => api.get<ProviderType>("/api/Providers/me"),
  submitVerifiedProvider: (data: FormData) =>
    api.post("/api/Providers/verification-documents", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
  changeAvilability: (data: boolean) =>
    api.patch("/api/Providers/me/availability", { isAvailable: data }),
  getProviderInfo: (id: string) =>
    api.get<providerInfoType>(`/api/Providers/${id}`),

  getAllProviders: (data: VistorProviderRequest) =>
    api.get<VistorProviderResponse>("/api/Providers", {
      params: data,
    }),
};

export default providerService;
