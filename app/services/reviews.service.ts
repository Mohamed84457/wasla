import { api } from "../lib/axios";

// types
import {
  ReviewsProviderRequest,
  ReviewsProviderResponse,
} from "../types/review";

const reviewsService = {
  getProviderReviews: (id: string, queries: ReviewsProviderRequest) =>
    api.get<ReviewsProviderResponse>(`/api/Providers/${id}/reviews`, {
      params: queries,
    }),
};

export default reviewsService;
