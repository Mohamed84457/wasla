export type service = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  basePrice: number;
  serviceCategoryId: string;
  distanceM: number;
  providerProfile: {
    providerProfileId: string;
    userId: string;
    legalFullName: string;
    profileImageUrl: string | null;
    ratingAverage: number;
    completedJobsCount: number;
  };
};

export type getServicesResponse = {
  items: service[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

export type getServicesRequest = {
  Page?: number;
  PageSize?: number;
  Search?: string;
  CategoryId?: string;
  Lat?: number;
  Lng?: number;
  RadiusM?: number;
  MinRating?: number;
  MaxPrice?: number;
  Sort?: "distance" | "rating" | "price";
};

// specific service page
export type serviceType = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  basePrice: number;
  serviceCategoryId: string;
  serviceCategoryName: string;
  providerProfile: {
    providerProfileId: string;
    userId: string;
    legalFullName: string;
    profileImageUrl: string | null;
    ratingAverage: number;
    completedJobsCount: number;
  };
};

// service offering of provider
export type offeringType = {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  basePrice: number;
};

// services offering of provider in provider page
export type providerOfferingType = {
  id: string;
  providerProfileId: string;
  serviceCategoryId: string;
  title: string;
  description: string;
  imageUrl: string;
  basePrice: number;
  isActive: boolean;
};

export type myProviderOfferingRequest = {
  IsActive?: boolean;
  Page?: number;
  PageSize?: number;
};

export type myProviderOfferingResponse = {
  items: providerOfferingType[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

export type editMyProviderOfferingRequest = {
  id: string;
  form: FormData;
};

export type editMyProviderOfferingResponse = providerOfferingType;
