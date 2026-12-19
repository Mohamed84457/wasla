"use client";

import Image from "next/image";
import { resolveImage } from "@/app/utils/resolveImage";
import {
  BadgeCheck,
  CircleDollarSign,
  Pencil,
  Power,
  Trash2,
} from "lucide-react";
import { providerOfferingType } from "@/app/types/services";

interface IOfferingServiceCardProps {
  service: providerOfferingType;
  loadingEdit: boolean;
  loadingDelete: boolean;
  onEdit: (service: providerOfferingType) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (service: providerOfferingType) => void;
}

export default function OfferingServiceCard({
  service,
  loadingEdit,
  loadingDelete,
  onEdit,
  onDelete,
  onToggleStatus,
}: IOfferingServiceCardProps) {

  const isLoading=loadingDelete||loadingEdit
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <img
          src={resolveImage(service.imageUrl, "/placeholder/service.png")}
          alt={service.title}
          //   fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Status */}
        <span
          className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-md ${
            service.isActive
              ? "bg-green-100/95 text-green-700"
              : "bg-gray-100/95 text-gray-600"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              service.isActive ? "bg-green-600" : "bg-gray-500"
            }`}
          />
          {service.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 p-4">
        <div className="space-y-2">
          <h3 className="line-clamp-1 text-lg font-bold text-primary-text">
            {service.title}
          </h3>

          <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-secondary-text">
            {service.description}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between rounded-lg bg-primary/5 p-3">
          <div className="flex items-center gap-2 text-secondary-text">
            <CircleDollarSign size={19} className="text-primary" />
            <span className="text-sm font-medium">Base Price</span>
          </div>

          <span className="text-lg font-bold text-primary">
            {service.basePrice.toLocaleString("en-US")} EGP
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 border-t border-border pt-3">
          <button
            disabled={isLoading}
            onClick={() => onEdit(service)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-primary-text transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Pencil size={15} />
            Edit
          </button>

          <button
            disabled={isLoading}
            onClick={() => onToggleStatus(service)}
            title={service.isActive ? "Deactivate service" : "Activate service"}
            className={`flex items-center justify-center rounded-lg border p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              service.isActive
                ? "border-amber-200 text-amber-600 hover:bg-amber-50"
                : "border-green-200 text-green-600 hover:bg-green-50"
            }`}
          >
            <Power size={17} />
          </button>

          <button
            disabled={isLoading}
            onClick={() => onDelete(service.id)}
            title="Delete service"
            className="flex items-center justify-center rounded-lg border border-red-200 p-2 text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
