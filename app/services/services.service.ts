import { api } from "../lib/axios";
import {
  editMyProviderOfferingRequest,
  editMyProviderOfferingResponse,
  getServicesRequest,
  getServicesResponse,
  myProviderOfferingRequest,
  myProviderOfferingResponse,
  providerOfferingType,
  serviceType,
} from "../types/services";

const servicesService = {
  getServices: (querys: getServicesRequest) =>
    api.get<getServicesResponse>(`/api/service-offerings`, {
      params: querys,
    }),
  getService: (id: string) =>
    api.get<serviceType>(`/api/service-offerings/${id}`),
  getMyServices: (data: myProviderOfferingRequest) =>
    api.get<myProviderOfferingResponse>("/api/service-offerings/me", {
      params: data,
    }),
  getMyService: (id: string) =>
    api.get<providerOfferingType>(`/api/service-offerings/me/${id}`),
  addService: (form: FormData) =>
    api.post("/api/service-offerings", form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
  deleteService: (id: string) => api.delete(`/api/service-offerings/${id}`),
  editService: (data: editMyProviderOfferingRequest) =>
    api.put<editMyProviderOfferingResponse>(
      `/api/service-offerings/${data.id}`,
      data.form,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    ),
};

export default servicesService;
