export const formateDate = (date: string) => {
  if (!date) return;
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
  return formattedDate;
};
