"use client";

import {
  CalendarDays,
  MapPin,
  UserRound,
  Wallet,
  Image as ImageIcon,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RequestServiceType } from "@/app/types/requestService";
import { formateDate } from "@/app/utils/formatDate";
import { Link } from "@/i18n/navigation";

interface RequestCardProps {
  request: RequestServiceType;
  role: "Citizen" | "Professional";
  onViewDetails: (id: string) => void;
}

// status of service request
const statusStyles = (status: string) => {
  const value = status.toLowerCase();

  if (value == "pending")
    //1
    return "bg-amber-50 text-amber-700 border-amber-200";

  if (value == "progress" || value == "accepted")
    //4 //2
    return "bg-blue-50 text-blue-700 border-blue-200";

  if (value == "completed")
    //5
    return "bg-green-50 text-green-700 border-green-200";

  if (
    value == "cancelled" || //6 cancelled
    value == "rejected" //3
  )
    return "bg-red-50 text-red-700 border-red-200";

  return "bg-gray-100 text-gray-700 border-gray-200"; // other
};

const formatPrice = (price: number | null) => {
  if (price === null || !Number.isFinite(price)) return "Not specified";

  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(price);
};

export default function RequestCard({
  request,
  role,
  onViewDetails,
}: RequestCardProps) {
  // Show the other participant based on the current user's role
  const participant =
    role === "Citizen" ? request.providerProfile : request.citizenProfile;

  const participantLabel =
    role === "Citizen" ? "Service Provider" : "Requested By";

  const participantName =
    role === "Citizen"
      ? request.providerProfile.legalFullName
      : role === "Professional"
        ? request.citizenProfile.fullName
        : "Unknown User";

  // Prefer the final agreed price
  const price =
    request.agreedPrice !== null
      ? { label: "Agreed Price", value: request.agreedPrice }
      : request.offeredPrice !== null
        ? { label: "Offered Price", value: request.offeredPrice }
        : { label: "Quoted Price", value: request.quotedPrice };

  const currentStatus = `Status ${request.status ?? "Unknown"}`;

  const initials = participantName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0784cc]/40 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-[#0784cc] dark:text-white">
            {request.serviceOfferingTitle}
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Request #{request.id.slice(0, 8).toUpperCase()}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles(request.status)}`}
        >
          {currentStatus}
        </span>
      </div>

      {/* Participant */}
      <div className="mt-5 flex items-center gap-3">
        <Avatar className="h-11 w-11 border border-gray-100">
          <AvatarImage src={participant?.profileImageUrl || undefined} />
          <AvatarFallback className="bg-[#0784cc]/10 font-semibold text-[#0784cc]">
            {initials || <UserRound size={18} />}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          {role == "Citizen" ? (
            <Link
              className="truncate text-sm font-semibold text-gray-800 hover:border-b  hover:border-b-secondary-color hover:text-secondary-hover dark:text-gray-100 "
              href={`/professional/${request.providerProfileId}`}
            >
              {participantName}
            </Link>
          ) : (
            <Link href={`/feed/accounts/${request.citizenId}`}>
              {participantName}
            </Link>
          )}

          <p className="text-xs text-gray-500">{participantLabel}</p>
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500 dark:text-gray-400">
        {request.description || "No description provided."}
      </p>

      {/* Request information */}
      <div className="mt-4 grid grid-cols-1 gap-3 ">
        <div className="flex  gap-2 text-sm text-gray-600 dark:text-gray-300">
          <CalendarDays size={16} className="shrink-0 text-[#0784cc]" />
          <span className="truncate">{formateDate(request.scheduledAt)}</span>
        </div>

        <div className="flex sm:text-end gap-2 text-sm text-gray-600 dark:text-gray-300">
          <MapPin size={16} className="shrink-0 text-[#0784cc]" />
          <span className="truncate">
            {request.addressText || "Location not provided"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <ImageIcon size={16} className="shrink-0 text-[#0784cc]" />
          <span>{request.images?.length || 0} Attachments</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
        <div>
          <p className="text-xs text-gray-400">{price.label}</p>
          <div className="mt-1 flex items-center gap-1.5">
            <Wallet size={16} className="text-[#0784cc]" />
            <span className="text-base font-bold text-gray-900 dark:text-white">
              {formatPrice(price.value)}
            </span>
          </div>
        </div>

        <Button
          onClick={() => onViewDetails(request.id)}
          className=" w-full   gap-2 bg-[#0784cc] text-white hover:bg-[#0674b5]"
          size="sm"
        >
          View Details
          <ArrowUpRight size={15} />
        </Button>
      </div>
    </article>
  );
}
