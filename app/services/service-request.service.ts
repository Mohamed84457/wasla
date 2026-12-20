import { api } from "@/app/lib/axios";

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  basePrice: number;
  serviceCategoryId: string;
  distanceM: number;
  providerProfile: {
    providerProfileId: string;
    userId: string;
    legalFullName: string;
    profileImageUrl: string;
    ratingAverage: number;
    completedJobsCount: number;
  };
}

export interface ServiceOfferingsResponse {
  items: ServiceOffering[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface CreateServiceRequestPayload {
  offeringId: string;
  scheduledAt: string;
  description: string;
  addressText: string;
  latitude: number;
  longitude: number;
  offeredPrice: number;
  paymentMethod: "Cash" | "Card";
  imageUrls: string[];
}

export interface CreatedServiceRequest {
  id: string;
  citizenId: string;
  providerProfileId: string;
  serviceOfferingId: string;
  serviceOfferingTitle: string;
  scheduledAt: string;
  description: string;
  addressText: string;
  status: number;
  quotedPrice: number;
  offeredPrice: number;
  agreedPrice: number;
 paymentMethod: number | string;
  paymentStatus: number;
  rejectionReason: string | null;
  cancellationReason: string | null;
  startedAt: string | null;
  completedAt: string | null;
  rowVersion: string;
  citizenProfile: unknown | null;
  providerProfile: unknown | null;
  images: {
    id: string;
    imageUrl: string;
    sortOrder: number;
  }[];
}

const serviceRequestService = {
  getOfferings: (page = 1, pageSize = 50) =>
    api.get<ServiceOfferingsResponse>("/api/service-offerings", {
      params: {
        Page: page,
        PageSize: pageSize,
      },
    }),

  createRequest: (payload: CreateServiceRequestPayload) =>
    api.post<CreatedServiceRequest>(
      "/api/service-requests",
      payload
    ),
};

export default serviceRequestService;
