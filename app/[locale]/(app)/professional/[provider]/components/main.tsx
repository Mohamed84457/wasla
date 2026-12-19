"use client";
import providerService from "@/app/services/provider.service";
import { providerInfoType } from "@/app/types/provider";
import { useEffect, useState } from "react";
import ProviderProfileDetails from "./providerDetails";
import { Skeleton } from "@/components/ui/skeleton";
import showToast from "@/app/utils/showToast";
import NotFoundComponent from "@/app/components/Ui/Home/notFoundComponent";
import ErrorComponent from "@/app/components/Ui/Home/errorComponent";

interface IProviderProfile {
  provider: string | null;
}
export default function ProviderProfilePage({ provider }: IProviderProfile) {
  if (!provider) return null;
  const [providerData, setProviderData] = useState<providerInfoType | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);
  // fetch provider profile
  useEffect(() => {
    let isMount = true;
    const getProviderProfile = async () => {
      setLoading(true);
      setError(false);
      setNotFound(false);
      setProviderData(null);
      try {
        const { data } = await providerService.getProviderInfo(provider);
        if (isMount) {
          setProviderData(data);
        }
      } catch (error: any) {
        if (!isMount) return;

        const status = error?.response?.status;

        if (status === 404) {
          setNotFound(true);
        } else {
          setError(true);

          showToast({
            title: "provider Page",
            description: "Failed to load provider profile.",
            type: "error",
          });
        }
      } finally {
        if (isMount) {
          setLoading(false);
        }
      }
    };
    getProviderProfile();
    return () => {
      isMount = false;
    };
  }, [provider]);

  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        <div className="w-2/5 h-22 flex gap-2">
          <Skeleton className="w-1/3 h-full" />
          <div className=" w-1/2 flex flex-col gap-2">
            <Skeleton className="w-full h-1/3" />
            <Skeleton className="w-full h-1/3" />
            <Skeleton className="w-full h-1/3" />
          </div>
        </div>
        <Skeleton className="w-full h-65" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          <Skeleton className="w-full h-48" />
          <Skeleton className="w-full h-48" />
          <Skeleton className="w-full h-48" />
          <Skeleton className="w-full h-48" />
        </div>
      </div>
    );
  }

  // Service Not Found
  if (notFound || (!providerData && !error)) {
    return <NotFoundComponent />;
  }

  // Server / Network Error
  if (error || !providerData) {
    return <ErrorComponent />;
  }
  return (
    <div>
      <ProviderProfileDetails provider={providerData} />
    </div>
  );
}
