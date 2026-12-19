
// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import type { SubmitEvent } from "react";
// import Link from "next/link";
// import { useLocale, useTranslations } from "next-intl";
// import { useRouter } from "next/navigation";

// import serviceRequestService, {
//   type ServiceOffering,
// } from "@/app/services/service-request.service";

// import { getErrorMessage } from "@/app/utils/getErrorMessage";
// import { getUserLocation } from "@/app/utils/getCurrentLocation";
// import showToast from "@/app/utils/showToast";

// import {
//   ArrowLeft,
//   ArrowRight,
//   CalendarDays,
//   Check,
//   Clock3,
//   CreditCard,
//   MapPin,
//   Navigation,
//   ShieldCheck,
//   Star,
//   Wallet,
//   Wrench,
//   RefreshCw,
//   ChevronDown,
// } from "lucide-react";

// type Service = {
//   id: string;
//   title: string;
//   description: string;
//   provider: string;
//   rating: number;
//   completedJobs: number;
//   price: number;
//   initials: string;
// };

// function mapOfferingToService(item: ServiceOffering): Service {
//   const providerName =
//     item.providerProfile?.legalFullName || "Service provider";

//   return {
//     id: item.id,
//     title: item.title,
//     description: item.description,
//     provider: providerName,
//     rating: item.providerProfile?.ratingAverage ?? 0,
//     completedJobs: item.providerProfile?.completedJobsCount ?? 0,
//     price: item.basePrice,
//     initials: providerName
//       .split(" ")
//       .filter(Boolean)
//       .slice(0, 2)
//       .map((part) => part[0])
//       .join("")
//       .toUpperCase(),
//   };
// }

// // TODO: confirm these values with the backend PaymentMethod enum.
// const PAYMENT_METHOD = { cash: "Cash", card: "Card" } as const;

// // GPS gives coordinates only, so ask OpenStreetMap for the place name.
// async function getAddressName(lat: number, lon: number, locale: string) {
//   const params = new URLSearchParams({
//     format: "jsonv2",
//     lat: String(lat),
//     lon: String(lon),
//     "accept-language": locale,
//   });
//   const response = await fetch(
//     `https://nominatim.openstreetmap.org/reverse?${params}`,
//     { signal: AbortSignal.timeout(8000) }
//   );
//   if (!response.ok) throw new Error("Reverse geocoding failed");
//   const data: { display_name?: string } = await response.json();
//   if (!data.display_name) throw new Error("No address found");
//   return data.display_name;
// }

// function ServiceDropdown({
//   services,
//   selected,
//   onSelect,
//   placeholder,
//   jobsLabel,
//   currency,
// }: {
//   services: Service[];
//   selected?: Service;
//   onSelect: (item: Service) => void;
//   placeholder: string;
//   jobsLabel: string;
//   currency: string;
// }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Close when clicking outside the dropdown.
//   useEffect(() => {
//     const handlePointerDown = (event: PointerEvent) => {
//       if (!containerRef.current?.contains(event.target as Node)) {
//         setIsOpen(false);
//       }
//     };
//     document.addEventListener("pointerdown", handlePointerDown);
//     return () => document.removeEventListener("pointerdown", handlePointerDown);
//   }, []);

//   const renderService = (item: Service) => (
//     <>
//       <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-color/10 text-sm font-bold text-primary-color">
//         {item.initials || "SP"}
//       </span>

//       <span className="min-w-0 flex-1">
//         <span className="block truncate text-sm font-bold text-primary-text">
//           {item.title}
//         </span>

//         <span className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-secondary-text">
//           <span>{item.provider}</span>
//           <span className="inline-flex items-center gap-1">
//             <Star size={13} className="fill-amber-400 text-amber-400" />
//             {item.rating.toFixed(1)}
//           </span>
//           <span>
//             {item.completedJobs} {jobsLabel}
//           </span>
//         </span>
//       </span>

//       <span className="shrink-0 text-sm font-extrabold text-primary-color">
//         {item.price.toLocaleString("en-US")} {currency}
//       </span>
//     </>
//   );

//   return (
//     <div
//       ref={containerRef}
//       className="relative"
//       onKeyDown={(event) => {
//         if (event.key === "Escape") setIsOpen(false);
//       }}
//     >
//       <button
//         type="button"
//         onClick={() => setIsOpen((open) => !open)}
//         aria-expanded={isOpen}
//         className={`flex min-h-16 w-full items-center gap-3 rounded-xl border bg-surface p-3 text-start transition ${
//           isOpen
//             ? "border-primary-color ring-2 ring-primary-color/10"
//             : "border-border hover:border-primary-color/50"
//         }`}
//       >
//         {selected ? (
//           renderService(selected)
//         ) : (
//           <span className="flex-1 text-sm text-secondary-text">
//             {placeholder}
//           </span>
//         )}

//         <ChevronDown
//           size={18}
//           className={`shrink-0 text-secondary-text transition-transform ${
//             isOpen ? "rotate-180" : ""
//           }`}
//         />
//       </button>

//       {isOpen && (
//         <ul className="absolute inset-x-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-xl border border-border bg-surface p-2 shadow-lg">
//           {services.map((item) => (
//             <li key={item.id}>
//               <button
//                 type="button"
//                 onClick={() => {
//                   onSelect(item);
//                   setIsOpen(false);
//                 }}
//                 className={`flex w-full items-center gap-3 rounded-lg p-3 text-start transition hover:bg-primary-color/5 ${
//                   selected?.id === item.id ? "bg-primary-color/10" : ""
//                 }`}
//               >
//                 {renderService(item)}
//                 {selected?.id === item.id && (
//                   <Check size={16} className="shrink-0 text-primary-color" />
//                 )}
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// function SectionHeading({
//   number,
//   title,
//   subtitle,
// }: {
//   number: string;
//   title: string;
//   subtitle: string;
// }) {
//   return (
//     <div className="mb-6 flex items-start gap-4">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-color/10 text-sm font-bold text-primary-color">
//         {number}
//       </div>

//       <div>
//         <h2 className="text-lg font-bold text-primary-text">
//           {title}
//         </h2>

//         <p className="mt-1 text-sm leading-6 text-secondary-text">
//           {subtitle}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function NewServiceRequestPage() {
//   const locale = useLocale();
//   const isArabic = locale === "ar";
//   const t = useTranslations("NewServiceRequest");

//   const router = useRouter();
//   const BackIcon = isArabic ? ArrowRight : ArrowLeft;

//   // Services states
//   const [services, setServices] = useState<Service[]>([]);
//   const [selectedService, setSelectedService] = useState("");
//   const [isLoadingServices, setIsLoadingServices] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [loadFailed, setLoadFailed] = useState(false);
//   const [retryCount, setRetryCount] = useState(0);

//   // Form states
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [description, setDescription] = useState("");
//   const [address, setAddress] = useState("");

//   // Location states
//   const [latitude, setLatitude] = useState<number | null>(null);
//   const [longitude, setLongitude] = useState<number | null>(null);
//   const [isGettingLocation, setIsGettingLocation] = useState(false);

//   // Budget and payment states
//   const [offeredPrice, setOfferedPrice] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">(
//     "cash"
//   );

//   // Load services from backend
//   useEffect(() => {
//     let isMounted = true;

//     const fetchServices = async () => {
//       try {
//         const response = await serviceRequestService.getOfferings(1, 50);

//         if (!isMounted) return;

//         const mappedServices = (response.data.items ?? []).map(
//           mapOfferingToService
//         );

//         setServices(mappedServices);

//         // Preselect only when the link says which offering: ?offeringId=...
//         const offeringId = new URLSearchParams(window.location.search).get(
//           "offeringId"
//         );
//         const preselected = mappedServices.find(
//           (item) => item.id === offeringId
//         );

//         setSelectedService(preselected?.id ?? "");
//         setOfferedPrice(preselected ? String(preselected.price) : "");

//         setLoadFailed(false);
//       } catch (error) {
//         if (!isMounted) return;

//         setLoadFailed(true);

//         showToast({
//           title: getErrorMessage(error) || t("loadError"),
//           type: "error",
//         });
//       } finally {
//         if (isMounted) {
//           setIsLoadingServices(false);
//         }
//       }
//     };

//     void fetchServices();

//     return () => {
//       isMounted = false;
//     };
//   }, [retryCount, t]);

//   // Get selected service
//   const service = useMemo(
//     () => services.find((item) => item.id === selectedService),
//     [services, selectedService]
//   );

//   // Handle service selection
//   const handleServiceChange = (item: Service) => {
//     setSelectedService(item.id);
//     setOfferedPrice(String(item.price));
//   };

//   // Retry loading services
//   const handleRetry = () => {
//     setIsLoadingServices(true);
//     setLoadFailed(false);
//     setRetryCount((count) => count + 1);
//   };

//   // Save the GPS point and look up its address.
//   const lookupId = useRef(0);
//   const handlePickLocation = async (lat: number, lon: number) => {
//     const id = ++lookupId.current;
//     setLatitude(lat);
//     setLongitude(lon);

//     try {
//       const name = await getAddressName(lat, lon, locale);
//       if (id === lookupId.current) setAddress(name); // ignore old replies
//     } catch {
//       if (id === lookupId.current) {
//         setAddress("");
//         showToast({ title: t("addressNotFound"), type: "warning" });
//       }
//     }
//   };

//   // Get user's current location
//   const handleGetLocation = async () => {
//     setIsGettingLocation(true);

//     try {
//       const location = await getUserLocation();
//       await handlePickLocation(location.latitude, location.longitude);
//       showToast({ title: t("locationSuccess"), type: "success" });
//     } catch {
//       showToast({ title: t("locationError"), type: "error" });
//     } finally {
//       setIsGettingLocation(false);
//     }
//   };

//   // Submit service request
//   const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     if (isSubmitting) return;

//     if (
//       !service ||
//       !date ||
//       !time ||
//       !description.trim() ||
//       description.trim().length > 1000 ||
//       !address.trim() ||
//       !offeredPrice
//     ) {
//       showToast({
//         title: t("required"),
//         type: "warning",
//       });
//       return;
//     }

//     const price = Number(offeredPrice);

//     if (!Number.isFinite(price) || price <= 0) {
//       showToast({
//         title: t("invalidPrice"),
//         type: "warning",
//       });
//       return;
//     }

//     if (latitude === null || longitude === null) {
//       showToast({
//         title: t("invalidLocation"),
//         type: "warning",
//       });
//       return;
//     }

//     // Build the scheduled date using the user's local timezone.
//     const scheduledAt = new Date(`${date}T${time}:00`);

//     if (
//       Number.isNaN(scheduledAt.getTime()) ||
//       scheduledAt.getTime() <= Date.now()
//     ) {
//       showToast({
//         title: t("futureDate"),
//         type: "warning",
//       });
//       return;
//     }


//     const payload = {
//       offeringId: service.id,
//       scheduledAt: scheduledAt.toISOString(),
//       description: description.trim(),
//       addressText: address.trim(),
//       latitude,
//       longitude,
//       offeredPrice: price,
//       paymentMethod: PAYMENT_METHOD[paymentMethod],
//       imageUrls: [],
//     };

//     try {
//       setIsSubmitting(true);

//       const response =
//         await serviceRequestService.createRequest(payload);

//       showToast({
//         title: t("submitSuccess"),
//         description: response.data.serviceOfferingTitle,
//         type: "success",
//       });

//       router.push(`/${locale}/customer/requests`);
//     } catch (error) {
//       showToast({
//         title: getErrorMessage(error) || t("submitError"),
//         type: "error",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Today in the user's timezone (YYYY-MM-DD), to block past dates.
//   const today = new Date().toLocaleDateString("en-CA");

//   const inputClass =
//     "mt-2 h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-primary-text outline-none transition placeholder:text-secondary-text/70 focus:border-primary-color focus:ring-2 focus:ring-primary-color/10";

//   // The value stays left-to-right; in Arabic it sits on the right, next to the icon.
//   const dateTimeClass = `[&::-webkit-calendar-picker-indicator]:hidden ${
//     isArabic
//       ? "pr-11 text-right [&::-webkit-date-and-time-value]:text-right [&::-webkit-datetime-edit]:flex [&::-webkit-datetime-edit]:justify-end"
//       : "pl-11 text-left"
//   }`;

//   const labelClass = "text-sm font-semibold text-primary-text";

//   const isSubmitDisabled =
//     isLoadingServices ||
//     loadFailed ||
//     services.length === 0 ||
//     !service ||
//     isSubmitting;

//   return (
//     <div
//       dir={isArabic ? "rtl" : "ltr"}
//       className="min-h-screen bg-gray px-4 py-8 text-primary-text sm:px-6 lg:px-10"
//     >
//       <div className="mx-auto max-w-6xl">
//         {/* Back navigation */}
//         <Link
//           href={`/${locale}/customer/requests`}
//           className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-secondary-text transition hover:text-primary-color"
//         >
//           <BackIcon size={17} />
//           {t("back")}
//         </Link>

//         {/* Page heading */}
//         <div className="mb-8">
//           <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-color/10 px-3 py-1.5 text-xs font-bold tracking-wide text-primary-color">
//             <Wrench size={14} />
//             {t("eyebrow")}
//           </div>

//           <h1 className="text-3xl font-extrabold tracking-tight text-primary-text sm:text-4xl">
//             {t("title")}
//           </h1>

//           <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary-text sm:text-base">
//             {t("subtitle")}
//           </p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
//             {/* Main form */}
//             <div className="space-y-6">
//               {/* 01 - Service selection */}
//               <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7">
//                 <SectionHeading
//                   number="01"
//                   title={t("service")}
//                   subtitle={t("serviceHint")}
//                 />

//                 {isLoadingServices && (
//                   <div className="flex items-center justify-center gap-3 rounded-xl border border-border p-8 text-sm text-secondary-text">
//                     <RefreshCw size={18} className="animate-spin" />
//                     {t("loadingServices")}
//                   </div>
//                 )}

//                 {!isLoadingServices && loadFailed && (
//                   <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center dark:border-red-900 dark:bg-red-950/20">
//                     <p className="text-sm font-medium text-red-700 dark:text-red-300">
//                       {t("loadError")}
//                     </p>

//                     <button
//                       type="button"
//                       onClick={handleRetry}
//                       className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary-color px-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
//                     >
//                       <RefreshCw size={15} />
//                       {t("retry")}
//                     </button>
//                   </div>
//                 )}

//                 {!isLoadingServices &&
//                   !loadFailed &&
//                   services.length === 0 && (
//                     <div className="rounded-xl border border-border p-8 text-center">
//                       <Wrench
//                         size={28}
//                         className="mx-auto mb-3 text-secondary-text"
//                       />

//                       <p className="text-sm font-medium text-secondary-text">
//                         {t("noServices")}
//                       </p>
//                     </div>
//                   )}

//                 {!isLoadingServices &&
//                   !loadFailed &&
//                   services.length > 0 && (
//                     <ServiceDropdown
//                       services={services}
//                       selected={service}
//                       onSelect={handleServiceChange}
//                       placeholder={t("selectPlaceholder")}
//                       jobsLabel={t("jobs")}
//                       currency={t("egp")}
//                     />
//                   )}
//               </section>

//               {/* 02 - Schedule */}
//               <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7">
//                 <SectionHeading
//                   number="02"
//                   title={t("schedule")}
//                   subtitle={t("scheduleHint")}
//                 />

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <label>
//                     <span className={labelClass}>{t("date")}</span>

//                     <div className="relative">
//                       <CalendarDays
//                         size={18}
//                         className="pointer-events-none absolute start-4 top-1/2 mt-1 -translate-y-1/2 text-secondary-text"
//                       />

//                       <input
//                         type="date"
//                         min={today}
//                         value={date}
//                         onChange={(event) => setDate(event.target.value)}
//                         onClick={(event) => event.currentTarget.showPicker?.()}
//                         dir="ltr"
//                         className={`${inputClass} ${dateTimeClass}`}
//                         required
//                       />
//                     </div>
//                   </label>

//                   <label>
//                     <span className={labelClass}>{t("time")}</span>

//                     <div className="relative">
//                       <Clock3
//                         size={18}
//                         className="pointer-events-none absolute start-4 top-1/2 mt-1 -translate-y-1/2 text-secondary-text"
//                       />

//                       <input
//                         type="time"
//                         value={time}
//                         onChange={(event) => setTime(event.target.value)}
//                         onClick={(event) => event.currentTarget.showPicker?.()}
//                         dir="ltr"
//                         className={`${inputClass} ${dateTimeClass}`}
//                         required
//                       />
//                     </div>
//                   </label>
//                 </div>
//               </section>

//               {/* 03 - Description */}
//               <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7">
//                 <SectionHeading
//                   number="03"
//                   title={t("description")}
//                   subtitle={t("descriptionHint")}
//                 />

//                 <textarea
//                   value={description}
//                   onChange={(event) => setDescription(event.target.value)}
//                   placeholder={t("descriptionPlaceholder")}
//                   rows={5}
//                   maxLength={1000}
//                   required
//                   className="w-full resize-y rounded-xl border border-border bg-surface p-4 text-sm leading-7 text-primary-text outline-none transition placeholder:text-secondary-text/70 focus:border-primary-color focus:ring-2 focus:ring-primary-color/10"
//                 />

//                 <p className="mt-2 text-end text-xs text-secondary-text">
//                   {description.length} / 1000
//                 </p>
//               </section>

//               {/* 04 - Location */}
//               <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7">
//                 <SectionHeading
//                   number="04"
//                   title={t("location")}
//                   subtitle={t("locationHint")}
//                 />

//                 <label>
//                   <span className={labelClass}>{t("address")}</span>

//                   <div className="relative">
//                     <MapPin
//                       size={18}
//                       className="absolute start-4 top-1/2 -translate-y-1/2 text-secondary-text"
//                     />

//                     <input
//                       type="text"
//                       value={address}
//                       onChange={(event) => setAddress(event.target.value)}
//                       placeholder={t("addressPlaceholder")}
//                       required
//                       className={`${inputClass} ps-11`}
//                     />
//                   </div>
//                 </label>

//                 <button
//                   type="button"
//                   onClick={handleGetLocation}
//                   disabled={isGettingLocation}
//                   className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary-color/30 px-4 text-sm font-semibold text-primary-color transition hover:bg-primary-color/5 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {isGettingLocation ? (
//                     <RefreshCw size={16} className="animate-spin" />
//                   ) : (
//                     <Navigation size={16} />
//                   )}

//                   {isGettingLocation
//                     ? t("gettingLocation")
//                     : t("useLocation")}
//                 </button>

//                 {latitude !== null && longitude !== null && (
//                   <div className="mt-4 rounded-xl bg-primary-color/5 p-4">
//                     <p className="mb-2 text-xs font-bold text-primary-color">
//                       {t("coordinates")}
//                     </p>

//                     <p
//                       className="text-xs text-secondary-text"
//                       dir="ltr"
//                     >
//                       {latitude.toFixed(6)}, {longitude.toFixed(6)}
//                     </p>
//                   </div>
//                 )}
//               </section>

//               {/* 05 - Budget */}
//               <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7">
//                 <SectionHeading
//                   number="05"
//                   title={t("budget")}
//                   subtitle={t("budgetHint")}
//                 />

//                 <div className="relative">
//                   <Wallet
//                     size={18}
//                     className="absolute start-4 top-1/2 -translate-y-1/2 text-secondary-text"
//                   />

//                   <input
//                     type="number"
//                     min="1"
//                     step="0.01"
//                     value={offeredPrice}
//                     onChange={(event) =>
//                       setOfferedPrice(event.target.value)
//                     }
//                     placeholder={t("budgetPlaceholder")}
//                     required
//                     onWheel={(event) => event.currentTarget.blur()}
//                     className={`${inputClass} ps-11 pe-16 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
//                   />

//                   <span className="absolute end-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-secondary-text">
//                     {t("egp")}
//                   </span>
//                 </div>
//               </section>

//               {/* 06 - Payment */}
//               <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7">
//                 <SectionHeading
//                   number="06"
//                   title={t("payment")}
//                   subtitle={t("paymentHint")}
//                 />

//                 <div className="grid gap-3 sm:grid-cols-2">
//                   {/* Cash */}
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod("cash")}
//                     aria-pressed={paymentMethod === "cash"}
//                     className={`flex items-center gap-3 rounded-xl border p-4 text-start transition ${
//                       paymentMethod === "cash"
//                         ? "border-primary-color bg-primary-color/5 ring-2 ring-primary-color/10"
//                         : "border-border hover:border-primary-color/50"
//                     }`}
//                   >
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-color/10 text-primary-color">
//                       <Wallet size={21} />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <p className="text-sm font-bold text-primary-text">
//                         {t("cash")}
//                       </p>

//                       <p className="mt-1 text-xs text-secondary-text">
//                         {t("cashDescription")}
//                       </p>
//                     </div>

//                     {paymentMethod === "cash" && (
//                       <Check
//                         size={18}
//                         className="shrink-0 text-primary-color"
//                       />
//                     )}
//                   </button>

//                   {/* Card */}
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod("card")}
//                     aria-pressed={paymentMethod === "card"}
//                     className={`flex items-center gap-3 rounded-xl border p-4 text-start transition ${
//                       paymentMethod === "card"
//                         ? "border-primary-color bg-primary-color/5 ring-2 ring-primary-color/10"
//                         : "border-border hover:border-primary-color/50"
//                     }`}
//                   >
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-color/10 text-primary-color">
//                       <CreditCard size={21} />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <p className="text-sm font-bold text-primary-text">
//                         {t("card")}
//                       </p>

//                       <p className="mt-1 text-xs text-secondary-text">
//                         {t("cardDescription")}
//                       </p>
//                     </div>

//                     {paymentMethod === "card" && (
//                       <Check
//                         size={18}
//                         className="shrink-0 text-primary-color"
//                       />
//                     )}
//                   </button>
//                 </div>
//               </section>
//             </div>

//             {/* Summary */}
//             <aside className="lg:sticky lg:top-24">
//               <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
//                 <div className="border-b border-border p-5">
//                   <h2 className="text-lg font-bold text-primary-text">
//                     {t("summary")}
//                   </h2>

//                   <p className="mt-1 text-xs leading-5 text-secondary-text">
//                     {t("summaryHint")}
//                   </p>
//                 </div>

//                 <div className="space-y-5 p-5">
//                   {/* Selected service */}
//                   <div>
//                     <p className="mb-2 text-xs text-secondary-text">
//                       {t("chosenService")}
//                     </p>

//                     <p className="text-sm font-bold text-primary-text">
//                       {service?.title || t("noServiceSelected")}
//                     </p>
//                   </div>

//                   <div className="h-px bg-border" />

//                   {/* Provider */}
//                   <div>
//                     <p className="mb-1 text-xs text-secondary-text">
//                       {t("provider")}
//                     </p>

//                     <p className="text-sm font-semibold text-primary-text">
//                       {service?.provider || "-"}
//                     </p>
//                   </div>

//                   <div className="h-px bg-border" />

//                   {/* Schedule */}
//                   <div>
//                     <p className="mb-1 text-xs text-secondary-text">
//                       {t("scheduled")}
//                     </p>

//                     <p className="text-sm font-semibold text-primary-text">
//                       {date || t("noDate")}
//                     </p>

//                     <p className="mt-1 text-xs text-secondary-text">
//                       {time || t("noTime")}
//                     </p>
//                   </div>

//                   <div className="h-px bg-border" />

//                   {/* Payment method */}
//                   <div>
//                     <p className="mb-1 text-xs text-secondary-text">
//                       {t("paymentMethod")}
//                     </p>

//                     <p className="text-sm font-semibold text-primary-text">
//                       {paymentMethod === "cash" ? t("cash") : t("card")}
//                     </p>
//                   </div>

//                   {/* Offered price */}
//                   <div className="rounded-xl bg-primary-color/5 p-4">
//                     <p className="text-xs text-secondary-text">
//                       {t("total")}
//                     </p>

//                     <p className="mt-2 text-2xl font-extrabold text-primary-color">
//                       {Number(offeredPrice || 0).toLocaleString("en-US")}{" "}
//                       <span className="text-sm">{t("egp")}</span>
//                     </p>
//                   </div>

//                   {/* Submit */}
//                   <button
//                     type="submit"
//                     disabled={isSubmitDisabled}
//                     className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-color px-5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary-color/20 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     {isSubmitting ? (
//                       <>
//                         <RefreshCw
//                           size={17}
//                           className="animate-spin"
//                         />
//                         {t("submitting")}
//                       </>
//                     ) : (
//                       <>
//                         {t("submit")}

//                         {isArabic ? (
//                           <ArrowLeft size={17} />
//                         ) : (
//                           <ArrowRight size={17} />
//                         )}
//                       </>
//                     )}
//                   </button>

//                   <p className="text-center text-xs leading-6 text-secondary-text">
//                     <ShieldCheck
//                       size={14}
//                       className="me-1 inline-block align-middle"
//                     />

//                     {t("secure")}
//                   </p>
//                 </div>
//               </div>
//             </aside>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }


export default function NewRequestPage() {
  return <div>new Request</div>;
}
