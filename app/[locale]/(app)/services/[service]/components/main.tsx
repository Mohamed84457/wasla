"use client";

import servicesService from "@/app/services/services.service";
import { serviceType } from "@/app/types/services";
import showToast from "@/app/utils/showToast";

import { useEffect, useState } from "react";
import ServiceDetails from "./serviceDetails";
import { Skeleton } from "@/components/ui/skeleton";

import { ArrowLeft, FileX, Home, RefreshCw } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import ErrorComponent from "@/app/components/Ui/Home/errorComponent";
import NotFoundComponent from "@/app/components/Ui/Home/notFoundComponent";

export default function ServicePageComponent({ service }: { service: string }) {
  const router = useRouter();

  const [serviceData, setServiceData] = useState<serviceType | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const getServiceData = async () => {
      try {
        setLoading(true);
        setError(false);
        setNotFound(false);
        setServiceData(null);

        const { data } = await servicesService.getService(service);

        if (isMounted) {
          setServiceData(data);
        }
      } catch (error: any) {
        if (!isMounted) return;

        const status = error?.response?.status;

        if (status === 404) {
          setNotFound(true);
        } else {
          setError(true);

          showToast({
            title: "Service Page",
            description: "Failed to load service details.",
            type: "error",
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getServiceData();

    return () => {
      isMounted = false;
    };
  }, [service]);

  // Loading State
  if (loading) {
    return (
      <div
        className="mx-auto grid min-h-[70vh] w-full max-w-6xl
        gap-8 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_340px]"
      >
        <div className="space-y-4">
          <Skeleton className="h-80 w-full rounded-xl" />
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-5 w-1/4" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-5 w-2/3" />
        </div>

        <div>
          <Skeleton className="h-80 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  // Service Not Found
  if (notFound || (!serviceData && !error)) {
    return <NotFoundComponent />;
  }

  // Server / Network Error
  if (error) {
    return <ErrorComponent />;
  }

  // Success
  return <ServiceDetails service={serviceData!} />;
}
