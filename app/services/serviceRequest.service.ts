import { api } from "../lib/axios";
import {
  getRequestsServicesRequest,
  getRequestsServicesResponse,
} from "../types/requestService";

const serviceRequestService = {
  getServiceRequests: (data: getRequestsServicesRequest) =>
    api.get<getRequestsServicesResponse>("/api/service-requests", {
      params: data,
    }),
};

export default serviceRequestService;
