import { getRequestsServicesRequest } from "@/app/types/requestService";

export const getRequestsQueries = (
  searchParams: URLSearchParams,
): getRequestsServicesRequest => {
  const getNumber = (key: string) => {
    const value = searchParams.get(key);

    if (value === null || value.trim() === "") return undefined;

    const number = Number(value);

    return Number.isFinite(number) ? number : undefined;
  };

  return {
    status: getNumber("status"),
    page: getNumber("page"),
    pageSize: getNumber("pageSize"),
  };
};
