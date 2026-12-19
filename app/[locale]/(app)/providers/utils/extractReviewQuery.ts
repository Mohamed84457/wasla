import { ReviewsProviderRequest } from "@/app/types/review";


export const getReviewQueries = (
  searchParams: URLSearchParams,
): ReviewsProviderRequest => {
  const getNumber = (key: string) => {
    const value = searchParams.get(key);

    if (value === null || value.trim() === "") return undefined;

    const number = Number(value);

    return Number.isFinite(number) ? number : undefined;
  };

  return {
    page: getNumber("page") ?? 1,
    pageSize: getNumber("pageSize") ?? 10,
  };
};
