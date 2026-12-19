"use client";

import dynamic from "next/dynamic";
import type { LocationMapProps } from "./VistorLeafletLocationMap";
import { Spinner } from "@/components/ui/spinner";

const DynamicLocationMap = dynamic<LocationMapProps>(
  () => import("./VistorLeafletLocationMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[400px] w-full items-center justify-center rounded-2xl border border-border bg-muted">
        <p className="text-sm text-muted-foreground">
          <Spinner className="text-primary " />
        </p>
      </div>
    ),
  },
);

// actual fetched map from api
export default function LocationMap(props: LocationMapProps) {
  return <DynamicLocationMap {...props} />;
}
