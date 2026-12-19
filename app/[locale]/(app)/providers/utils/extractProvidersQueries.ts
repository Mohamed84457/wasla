import { VistorProviderRequest } from "@/app/types/provider";

export const getProvidersQueries = (
  searchParams: URLSearchParams,
): VistorProviderRequest => {
  const getNumber = (key: string) => {
    const value = searchParams.get(key);

    if (value === null || value.trim() === "") return undefined;

    const number = Number(value);

    return Number.isFinite(number) ? number : undefined;
  };

  return {
    CategoryId: searchParams.get("Category") || undefined,
    Lat: getNumber("Lat"),
    Lng: getNumber("Lng"),
    RadiusM: getNumber("RadiusM"),
    MinRating: getNumber("MinRating"),
  };
};
