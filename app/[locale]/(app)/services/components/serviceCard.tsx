"use client";

import Image from "next/image";
// store
import { useAppSelector } from "@/app/hooks/redux";
import { MapPin, Star, ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { useRouter } from "@/i18n/navigation";

import { service } from "@/app/types/services";
import { resolveImage } from "@/app/utils/resolveImage";

interface ServiceCardProps {
  service: service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  // const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";
  const serviceImageUrl = resolveImage(service.imageUrl, "/placeholder/service.png");
  const providerImageUrl = resolveImage(
    service?.providerProfile.profileImageUrl,
    "/placeholder/provider.png",
  );
  // store
  const { user } = useAppSelector((state) => state.auth);

  const router = useRouter();

  const provider = service.providerProfile;

  const distance =
    typeof service.distanceM === "number" &&
    Number.isFinite(service.distanceM) &&
    service.distanceM >= 0
      ? service.distanceM >= 1000
        ? `${(service.distanceM / 1000).toFixed(1)} km`
        : `${Math.round(service.distanceM)} m`
      : null;

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0784cc]/40 hover:shadow-xl">
      {/* Service Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {service.imageUrl ? (
          <Image
            src={serviceImageUrl}
            alt={service.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-400">
            <BriefcaseBusiness size={36} />
            <span className="text-sm">No image available</span>
          </div>
        )}

        {/* Price badge */}
        <div className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur">
          <span className="text-xs text-gray-500">Starting from</span>
          <p className="font-bold text-[#0784cc]">
            {service.basePrice.toLocaleString()} EGP
          </p>
        </div>
      </div>

      <div className="p-4">
        {/* Provider Information */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100">
              {provider.profileImageUrl ? (
                <Image
                  src={providerImageUrl}
                  alt={provider.legalFullName}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <span className="flex h-full items-center justify-center text-sm font-bold text-gray-500">
                  {provider.legalFullName.charAt(0)}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {provider.legalFullName}
              </p>

              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Star size={13} className="fill-amber-400 text-amber-400" />

                {provider.ratingAverage > 0 ? (
                  <>
                    <span className="font-medium text-gray-700">
                      {provider.ratingAverage.toFixed(1)}
                    </span>
                    <span>·</span>
                    <span>{provider.completedJobsCount} jobs</span>
                  </>
                ) : (
                  <span>New provider</span>
                )}
              </div>
            </div>
          </div>

          {distance && (
            <div className="flex shrink-0 items-center gap-1 text-xs text-gray-500">
              <MapPin size={14} className="text-[#0784cc]" />
              {distance}
            </div>
          )}
        </div>

        {/* Service Details */}
        <div className="mb-4">
          <h3 className="mb-2 line-clamp-1 text-lg font-bold text-gray-900 transition-colors group-hover:text-[#0784cc]">
            {service.title}
          </h3>

          <p className="line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
            {service.description}
          </p>
        </div>

        {/* Details Button */}
        <div className="border-t border-gray-100 pt-3">
          <button
            onClick={() => {
              if (user) {
                router.push(`/services/${service.id}`);
              } else {
                router.push(`/login`);
              }
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0784cc]/10 px-4 py-2.5 text-sm font-semibold text-[#0784cc] transition-colors hover:bg-[#0784cc] hover:text-white"
          >
            View Details
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
