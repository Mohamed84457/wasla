export const formatPrice = (price: number, locale: string): string => {
  const formatedprice = new Intl.NumberFormat(locale, {
    style: "currency", //
    currency: "EGP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);

  return formatedprice;
};
