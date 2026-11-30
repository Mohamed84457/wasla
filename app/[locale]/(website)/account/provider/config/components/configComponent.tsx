"use client";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import {
  getProviderProfile,
  changeAvilability,
} from "@/app/features/prodiverProfile/providerProfileThunks";

import { useEffect } from "react";
import { Power } from "lucide-react";

import showToast from "@/app/utils/showToast";
import IdentityVerification from "./identityVerification";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProviderConfigComponent() {
  // store
  const dispatch = useAppDispatch();
  const {
    data,
    errorProfile,
    loadingProfile,
    changingAvilability,
    errorChangeAvilability,
  } = useAppSelector((state) => state.providerProfile);
  // fetch provider
  useEffect(() => {
    (async () => {
      try {
        await dispatch(getProviderProfile()).unwrap();
      } catch (error) {
        showToast({
          title: "provider profile",
          description: errorProfile ?? "Faild to get provider profile",
          type: "error",
        });
      }
    })();
  }, [dispatch]);

  const handleAvailabilityChange = async () => {
    if (data?.status !== "Approved") {
      showToast({
        title: "change your avilability",
        description: "only approved provider can change avilability",
        type: "error",
      });
      return;
    }
    try {
      const status = !data?.isAvailable;
      await dispatch(changeAvilability(status)).unwrap();
    } catch (error) {
      showToast({
        title: "change your avilability",
        description: errorChangeAvilability,
        type: "error",
      });
    }
  };
  if (loadingProfile) return <Skeleton className="w-full h-5/6" />;
  if (!data) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-text">
          Provider Settings
        </h1>
        <p className="mt-2 text-sm text-secondary-text">
          Manage your professional verification and availability.
        </p>
      </div>

      {/* Availability */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
              <Power size={23} />
            </div>

            <div>
              <h2 className="font-bold text-primary-text">Availability</h2>
              <p className="mt-1 text-sm text-secondary-text">
                Control whether customers can send you new service requests.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    data?.isAvailable ? "bg-green-500" : "bg-gray-400"
                  }`}
                />
                <span className="text-sm font-medium text-primary-text">
                  {data?.isAvailable
                    ? "Currently Available"
                    : "Currently Unavailable"}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            disabled={changingAvilability || data.status != "Approved"}
            aria-checked={data?.isAvailable}
            onClick={handleAvailabilityChange}
            className={`relative h-7 w-14 shrink-0 rounded-full transition-colors ${
              data?.isAvailable
                ? "bg-primary-color"
                : "bg-gray-300 dark:bg-gray-700"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                data?.isAvailable ? "left-8" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-accent p-4">
          <p className="text-sm text-secondary-text">
            {data?.isAvailable
              ? "Customers can discover your services and send you new requests."
              : "You won't receive new service requests while unavailable."}
          </p>
        </div>
      </section>

      {/* Identity Verification */}
      {data.status === "Approved" ? (
        <div className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-700 dark:bg-green-950/30 dark:text-green-400">
          Your identity has been successfully verified.
        </div>
      ) : (
        <IdentityVerification />
      )}
    </div>
  );
}
