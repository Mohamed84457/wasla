import { getCategoryRequest } from "@/app/types/category";

export const getCategoryQueries = (
  searchParams: URLSearchParams
): getCategoryRequest => {
  const getNumber = (key: string) => {
    const value = searchParams.get(key);

    if (value === null || value.trim() === "") return undefined;

    const number = Number(value);

    return Number.isFinite(number) ? number : undefined;
  };

  return {
    page: getNumber("page") ?? 1,
    pageSize: getNumber("pageSize") ?? 10,
    search: searchParams.get("search") || undefined,
   
  };
};