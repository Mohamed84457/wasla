import { myProviderOfferingRequest } from "@/app/types/services";

export const getOfferingsQueries = (
  searchParams: URLSearchParams,
): myProviderOfferingRequest => {
  const getNumber = (key: string) => {
    const value = searchParams.get(key);

    if (value === null || value.trim() === "") return undefined;

    const number = Number(value);

    return Number.isFinite(number) ? number : undefined;
  };

  if (
    searchParams.get("IsActive") == "false" ||
    searchParams.get("IsActive") == "true"
  ) {
    return {
      Page: getNumber("Page") ?? 1,
      PageSize: getNumber("PageSize") ?? 10,
      IsActive: searchParams.get("IsActive") == "true" ? true : false,
    };
  } else {
    return {
      Page: getNumber("Page") ?? 1,
      PageSize: getNumber("PageSize") ?? 10,
    };
  }

  //   return {
  //     Page: getNumber("Page") ?? 1,
  //     PageSize: getNumber("PageSize") ?? 10,
  //     IsActive: searchParams.get("IsActive")
  //       ? Boolean(searchParams.get("IsActive"))
  //       : undefined,
  //   };
};
