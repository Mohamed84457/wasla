import { getServicesRequest } from "@/app/types/services";

export const getServiceQueries = (
  searchParams: URLSearchParams
): getServicesRequest => {
  const getNumber = (key: string) => {
    const value = searchParams.get(key);

    if (value === null || value.trim() === "") return undefined;

    const number = Number(value);

    return Number.isFinite(number) ? number : undefined;
  };

  return {
    Page: getNumber("Page") ?? 1,
    PageSize: getNumber("PageSize") ?? 10,
    Search: searchParams.get("Search") || undefined,
    CategoryId: searchParams.get("Category") || undefined,
    Lat: getNumber("Lat"),
    Lng: getNumber("Lng"),
    RadiusM: getNumber("RadiusM"),
    MinRating: getNumber("MinRating"),
    MaxPrice: getNumber("MaxPrice"),
    Sort: (["distance", "rating", "price"].includes(
      searchParams.get("Sort") || ""
    )
      ? searchParams.get("Sort")
      : undefined) as getServicesRequest["Sort"],
  };
};