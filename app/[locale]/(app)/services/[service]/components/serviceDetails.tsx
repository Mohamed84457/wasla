"use client";

import providerService from "@/app/services/provider.service";
import { providerInfoType } from "@/app/types/provider";
import {
  getServicesResponse,
  offeringType,
  serviceType,
} from "@/app/types/services";
import { formatPrice } from "@/app/utils/formatPrice";
import { resolveImage } from "@/app/utils/resolveImage";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useRouter } from "@/i18n/navigation";
import { CircleCheck, MessageCircle, Star } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import OfferingCard from "../../../professional/[provider]/components/offeringServiceCard";
import servicesService from "@/app/services/services.service";
import ServiceCard from "../../components/serviceCard";

interface IServiceDetails {
  service: serviceType | null;
  included?: string[];
}

const DEFAULT_INCLUDED = [
  "Professional inspection",
  "High-quality workmanship",
  "Reliable service",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function ServiceDetails({
  service,
  included = DEFAULT_INCLUDED,
}: IServiceDetails) {
  if (!service) return null;
  const [moreProviderDetails, setMoreProviderDetails] =
    useState<providerInfoType | null>(null);
  const [loadingProvider, setLoadingProvider] = useState(false);
  const [otherOfferings, setOherOfferings] = useState<offeringType[]>([]);

  const [categoryServices, setCategoryServices] =
    useState<getServicesResponse | null>(null);
  const [loadingCategoryOffers, setLoadingCategoryOffers] = useState(false);

  // fetch more provider details
  useEffect(() => {
    let isMounted = true;
    const getProviderInfo = async () => {
      try {
        setLoadingProvider(true);
        const { data } = await providerService.getProviderInfo(
          service.providerProfile.providerProfileId,
        );
        if (isMounted) {
          setMoreProviderDetails(data);

          const others = data.offerings.filter((o) => o.id !== service.id);
          setOherOfferings(others);
        }
      } catch (error) {
      } finally {
        if (isMounted) {
          setLoadingProvider(false);
        }
      }
    };
    getProviderInfo();
    return () => {
      isMounted = false;
    };
  }, []);

  // fetch other offers os same category
  useEffect(() => {
    let isMouted = true;
    const getCategoryOffers = async () => {
      setLoadingCategoryOffers(true);
      try {
        const { data } = await servicesService.getServices({
          CategoryId: service.serviceCategoryId,
          PageSize: 5,
        });
        if (isMouted) {
          setCategoryServices(data);
        }
      } catch (error) {
      } finally {
        if (isMouted) {
          setLoadingCategoryOffers(false);
        }
      }
    };
    getCategoryOffers();
    return () => {
      isMouted = false;
    };
  }, []);
  const { providerProfile: provider } = service;

  const locale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();

  const price = formatPrice(service.basePrice, locale);

  const hasRating = provider.ratingAverage > 0;
  const rating = provider.ratingAverage.toFixed(1);

  // handles
  const handleCategoryClick = (categoryId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("Category", categoryId);
    router.push(`/services?${params}`);
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      {/* ---------- Main column ---------- */}
      <main className="min-w-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-primary/5">
          <Image
            src={resolveImage(service.imageUrl, "/placeholder/service.png")}
            alt={service.title}
            fill
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover"
          />
        </div>

        <h1 className="mt-6 text-2xl font-bold leading-tight text-primary-text">
          {service.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span
            onClick={() => handleCategoryClick(service.serviceCategoryId)}
            className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary cursor-pointer hover:bg-secondary-hover hover:text-white"
          >
            {service.serviceCategoryName}
          </span>
          {hasRating && (
            <span
              className="flex items-center gap-1 text-sm font-semibold text-primary-text"
              aria-label={`Rated ${rating} out of 5`}
            >
              <Star className="text-yellow-500" />
              {rating}
            </span>
          )}
        </div>

        <section className="mt-8">
          <h2 className="text-base font-semibold text-primary-text">
            About this service
          </h2>
          <p className="mt-2 max-w-prose whitespace-pre-line text-sm leading-relaxed text-primary-text/70">
            {service.description}
          </p>
        </section>

        {included.length > 0 && (
          <section className="mt-8 border-t border-border pt-8">
            <h2 className="text-base font-semibold text-primary-text">
              What&apos;s included
            </h2>
            <ul className="mt-4 space-y-3">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-primary-text"
                >
                  <CircleCheck className="text-primary-color" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {/* ---------- Sidebar ---------- */}
      <aside className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-24">
        <p className="text-xs font-medium uppercase tracking-wide text-primary-text/60">
          Starting price
        </p>
        <p className="mt-3 text-3xl font-bold text-primary">{price}</p>
        <p className="mt-3 text-xs text-primary-text/60">
          Final price may depend on the requested work.
        </p>

        <div className="my-5 border-t border-border" />

        <h2 className="text-base font-semibold text-primary-text">
          Service Provider
        </h2>

        <div className="mt-4 flex items-center gap-3">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-primary/10 ring-1 ring-border">
            {provider.profileImageUrl ? (
              <Image
                src={resolveImage(
                  provider.profileImageUrl,
                  "/placeholder/provider.png",
                )}
                alt={provider.legalFullName}
                fill
                sizes="56px"
                className="object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-full items-center justify-center text-sm font-semibold text-primary"
              >
                {getInitials(provider.legalFullName)}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <Link
              href={`/professional/${provider.providerProfileId}`}
              className="truncate font-semibold text-primary-text cursor-pointer hover:text-primary-hover hover:border-b-primary-hover"
            >
              {provider.legalFullName}
            </Link>
            <p className="text-xs text-primary-text/60">
              Verified Professional
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-primary-text/60">Rating</dt>
            <dd className="flex items-center gap-1 font-semibold text-primary-text">
              {hasRating ? (
                <>
                  <Star className="text-yellow-500" />
                  {rating}
                </>
              ) : (
                <span className="font-normal text-primary-text/60">
                  No ratings yet
                </span>
              )}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-primary-text/60">Completed jobs</dt>
            <dd className="font-semibold text-primary-text">
              {provider.completedJobsCount}
            </dd>
          </div>
        </dl>

        {loadingProvider ? (
          <div className="flex flex-col gap-3 my-4">
            <Skeleton className="w-full h-12" />
            <Skeleton className="w-full h-12" />
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <button
              disabled={!moreProviderDetails?.isAvailable}
              type="button"
              onClick={() => {}}
              className="
              w-full rounded-xl bg-primary-text px-4 py-3
              text-sm font-semibold text-card
              transition-[opacity,transform] duration-200
              hover:opacity-90 active:scale-[0.98]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:bg-gray-400 disabled:cursor-not-allowed
            "
            >
              Request Service
            </button>

            <button
              type="button"
              onClick={() => {}}
              className="
              flex w-full items-center justify-center gap-2
              rounded-xl border border-border px-4 py-3
              text-sm font-medium text-primary-text
              transition-[background-color,border-color,transform] duration-200
              hover:border-primary/40 hover:bg-primary/5 active:scale-[0.98]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
            "
            >
              <MessageCircle size={20} className="text-secondary-text" />
              Contact Provider
            </button>
          </div>
        )}
      </aside>

      {/* more provider offers */}
      {loadingProvider ? (
        <div>
          <Skeleton className="w-full h-10 my-2" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 ">
            <Skeleton className="w-full h-48" />
            <Skeleton className="w-full h-48" />
            <Skeleton className="w-full h-48" />
            <Skeleton className="w-full h-48" />
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center px-2 my-3">
            <p>
              Anther offers from
              <Link
                href={`/professional/${service.providerProfile.providerProfileId}`}
                className="text-secondary-color hover:text-secondary-hover tracking-wider mx-2"
              >
                {service.providerProfile.legalFullName}
              </Link>
            </p>
            <span className="rounded-full border border-primary-color/20 bg-primary-color/5 px-4 py-2 text-sm font-semibold text-primary-color">
              {otherOfferings.length} Offers
            </span>
          </div>
          {moreProviderDetails?.offerings && otherOfferings?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 ">
              {otherOfferings.map((o) => (
                <OfferingCard key={o.id} offering={o} />
              ))}
            </div>
          ) : (
            <div className="flex items-center py-4">
              <p className="text-secondary-text m-auto h-12  ">
                No other Offers from this provider
              </p>
            </div>
          )}

          {/* more category offers */}
          {loadingCategoryOffers ? (
            <div>
              <Skeleton className="w-full h-10 my-3" />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-3">
                <Skeleton className="w-full h-48" />
                <Skeleton className="w-full h-48" />
                <Skeleton className="w-full h-48" />
                <Skeleton className="w-full h-48" />
              </div>
            </div>
          ) : (
            <div>
              <p className="text-base font-semibold text-primary-text my-4 p-2">
                Other offers from
                <Link
                  href={`/services/Category?${service.serviceCategoryId}`}
                  className="text-secondary-color hover:text-secondary-hover mx-2 tracking-wider"
                >
                  {service.serviceCategoryName}
                </Link>
                Category
              </p>
              {categoryServices && categoryServices?.items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-3">
                  {categoryServices?.items.map((o) => (
                    <ServiceCard key={o.id} service={o} />
                  ))}
                </div>
              ) : (
                <></>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
