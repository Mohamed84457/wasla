export type RequestServiceType = {
  id: string;
  citizenId: string;
  providerProfileId: string;
  serviceOfferingId: string;
  serviceOfferingTitle: string;
  scheduledAt: string;
  description: string;
  addressText: string;
  status: string;
  quotedPrice: number;
  offeredPrice: number;
  agreedPrice: number;
  paymentMethod: number;
  paymentStatus: number;
  rejectionReason: string;
  cancellationReason: string;
  startedAt: string;
  completedAt: string;
  rowVersion: string;
  citizenProfile:   {
    userId: string;
    fullName: string;
    profileImageUrl: string | null;
    phoneNumber: number;
  };
  providerProfile:   {
    providerProfileId: string;
    userId: string;
    legalFullName: string;
    profileImageUrl: string | null;
    ratingAverage: number;
    completedJobsCount: number;
  };
  images: [
    {
      id: string;
      imageUrl: string | null;
      sortOrder: number;
    },
  ];
};

export type newRequestServiceRequestType = {
  offeringId: string;
  scheduledAt: string;
  description: string;
  addressText: string;
  latitude: number;
  longitude: number;
  offeredPrice: number;
  paymentMethod: number;
  imageUrls: string[];
};

export type getRequestsServicesRequest = {
  status?: number;
  page?: number;
  pageSize?: number;
};
export type getRequestsServicesResponse = {
  items: RequestServiceType[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};
