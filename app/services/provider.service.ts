import { api } from "../lib/axios";

// types
import type { ProviderType } from "@/app/types/provider";

const providerService = {
  getProfile: () => api.get<ProviderType>("/api/Providers/me"),
  submitVerifiedProvider: (data: FormData) =>
    api.post("/api/Providers/verification-documents", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
  changeAvilability: (data: boolean) =>
    api.patch("/api/Providers/me/availability", { isAvailable: data }),
};

export default providerService;
