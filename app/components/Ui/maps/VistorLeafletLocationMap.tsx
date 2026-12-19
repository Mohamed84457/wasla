"use client";

import { useEffect, useMemo, useState } from "react";
import * as L from "leaflet";
import {
  Marker,
  Popup,
  MapContainer,
  TileLayer,
  CircleMarker,
} from "react-leaflet";
import { VistorProvider } from "@/app/types/provider";
import { resolveImage } from "@/app/utils/resolveImage";
import { Link } from "@/i18n/navigation";
import { Spinner } from "@/components/ui/spinner";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface LocationMapProps {
  center: Coordinates;
  value: Coordinates | null;
  onProviderClick: (provider: VistorProvider) => void;
  professionals: VistorProvider[] | null;
}

// Prevent unsafe characters in generated HTML attributes
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

// Custom provider image marker
function ProviderMarker({
  professional,
  onProviderClick,
}: {
  professional: VistorProvider;
  onProviderClick: (provider: VistorProvider) => void;
}) {
  const profileImage = resolveImage(
    professional.profileImageUrl,
    "/placeholder/provider.png",
  );

  const FALLBACK_AVATAR = "/images/avatar-placeholder.png"; // put any placeholder in /public

  const customIcon = useMemo(
    () =>
      L.divIcon({
        className: "leaflet-provider-pin-icon",
        html: `
        <div class="provider-pin">
          <span class="provider-pin__shadow"></span>
          <span class="provider-pin__tail"></span>
          <div class="provider-pin__body">
            <img
              src="${escapeHtml(profileImage || FALLBACK_AVATAR)}"
              alt=""
              draggable="false"
              onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}'"
            />
          </div>
        </div>
      `,
        iconSize: [56, 68],
        iconAnchor: [28, 64], // the tip of the tail sits on the real location
        popupAnchor: [0, -66], // popup opens just above the pin
      }),
    [profileImage],
  );

  return (
    <Marker
      position={[professional.latitude, professional.longitude]}
      icon={customIcon}
      title={professional.legalFullName}
      riseOnHover
      eventHandlers={{
        click: () => onProviderClick(professional),
      }}
    >
      <Popup>
        <div className="flex min-w-48 flex-col gap-3 p-1">
          <div className="flex items-center gap-3">
            <img
              src={profileImage}
              alt={professional.legalFullName}
              className="size-12 rounded-full border-2 border-[#0784cc] object-cover"
            />

            <div>
              <h3 className="font-bold text-gray-900">
                {professional.legalFullName}
              </h3>
              <p className="text-xs text-gray-500">provider</p>
            </div>
          </div>

          <Link
            href={`/professional/${professional.id}`}
            className="rounded-lg bg-gray-300 px-3 py-2 text-center text-sm font-semibold "
          >
            View Profile
          </Link>
        </div>
      </Popup>
    </Marker>
  );
}

export default function LeafletLocationMap({
  center,
  value,
  onProviderClick,
  professionals,
}: LocationMapProps) {
  const [mapKey, setMapKey] = useState<number | null>(null);

  useEffect(() => {
    setMapKey(10);
    return () => setMapKey(null); // destroy the map on unmount
  }, []);

  // to prevent mount anther map when navigate back to it
  if (!mapKey) {
    return (
      <div className="flex h-[400px] w-full items-center justify-center rounded-2xl border border-border bg-muted">
        <Spinner className="text-primary" />
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border shadow-sm">
      <MapContainer
        key={mapKey}
        center={[center.lat, center.lng]}
        zoom={14}
        scrollWheelZoom
        className="z-0 h-[400px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* User location - non-clickable */}
        {value && (
          <CircleMarker
            center={[value.lat, value.lng]}
            radius={7}
            interactive={false}
            pathOptions={{
              color: "#ffffff",
              weight: 3,
              fillColor: "#14b8a6",
              fillOpacity: 1,
            }}
          />
        )}

        {/* Provider image markers */}
        {professionals?.map((professional) => (
          <ProviderMarker
            key={professional.id}
            professional={professional}
            onProviderClick={onProviderClick}
          />
        ))}
      </MapContainer>
    </div>
  );
}
