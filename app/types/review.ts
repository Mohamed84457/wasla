export type ReviewType = {
  id: string;
  rating: number | null;
  comment: string | null;
  citizenId: string;
  serviceRequestId: string;
  createdAt: string;
  citizenFullName: string;
  citizenProfileImageUrl: null | string;
};

export type ReviewsProviderRequest = {
  page?: number;
  pageSize?: number;
};

export type ReviewsProviderResponse = {
  items: ReviewType[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};
