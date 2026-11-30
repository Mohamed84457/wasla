"use client";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  Star,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  Power,
  ClipboardList,
  Trophy,
} from "lucide-react";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { getProviderProfile } from "@/app/features/prodiverProfile/providerProfileThunks";

import { ProviderVerifiedStatus } from "@/app/types/provider";
import { useEffect } from "react";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";

const statusConfig: Record<
  ProviderVerifiedStatus,
  {
    label: string;
    description: string;
    className: string;
    icon: typeof CheckCircle2;
  }
> = {
  Incomplete: {
    label: "Not Submitted",
    description: "Your identity documents haven't been submitted yet.",
    className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
    icon: AlertCircle,
  },
  Pending: {
    label: "Under Review",
    description: "Your documents are currently being reviewed.",
    className:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
    icon: Clock,
  },
  Approved: {
    label: "Verified",
    description: "Your professional identity has been verified.",
    className:
      "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400",
    icon: CheckCircle2,
  },
  Rejected: {
    label: "Rejected",
    description: "Your verification request was rejected.",
    className: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
    icon: AlertCircle,
  },
  Suspended: {
    label: "Suspended",
    description: "Your data account is currently suspended.",
    className: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
    icon: AlertCircle,
  },
};

export default function ProviderProfileComponent() {
  // store
  const dispatch = useAppDispatch();
  const { data, loadingProfile, errorProfile } = useAppSelector(
    (state) => state.providerProfile,
  );

  const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

  useEffect(() => {
    (async () => {
      try {
        await dispatch(getProviderProfile());
      } catch (error) {
        showToast({
          title: "provider profile",
          description: errorProfile ?? "can not get profile data",
          type: "error",
        });
      }
    })();
  }, [dispatch]);

  if (loadingProfile) return <Skeleton className="h-5/6 w-full " />;
  if (!data) return null;

  const status = statusConfig[data.status];
  const StatusIcon = status.icon;

  const stats = [
    {
      label: "Active Offerings",
      value: data.activeOfferingsCount,
      icon: ClipboardList,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/30",
    },
    {
      label: "Completed Jobs",
      value: data.completedJobsCount,
      icon: Trophy,
      color: "text-green-600 bg-green-50 dark:bg-green-950/30",
    },
    {
      label: "Years of Experience",
      value: data.yearsOfExperience,
      icon: CalendarDays,
      color: "text-purple-600 bg-purple-50 dark:bg-purple-950/30",
    },
  ];

  const information = [
    {
      label: "Legal Full Name",
      value: data.legalFullName,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: data.email,
      icon: Mail,
      verified: data.emailConfirmed,
    },
    {
      label: "Contact Phone",
      value: data.contactPhone,
      icon: Phone,
    },
    {
      label: "Service Category",
      value: data.serviceCategoryName || "Not specified",
      icon: BriefcaseBusiness,
    },
    {
      label: "Address",
      value: data.addressText || "Not specified",
      icon: MapPin,
    },
    {
      label: "Experience",
      value: `${data.yearsOfExperience} years`,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-text">
            Professional Profile
          </h1>
          <p className="mt-1 text-sm text-secondary-text">
            View and manage your professional information.
          </p>
        </div>
      </div>

      {/* Profile Header */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="h-28 bg-gradient-to-r from-primary-color/20 via-primary-color/10 to-transparent" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              {data.profileImageUrl ? (
                <img
                  src={`${NEXT_PUBLIC_API_URL}${data.profileImageUrl}`}
                  alt={data.legalFullName}
                  className="h-24 w-24 rounded-2xl border-4 border-card bg-card object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-card bg-accent text-primary-color">
                  <UserRound size={42} />
                </div>
              )}

              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-primary-text">
                    {data.legalFullName}
                  </h2>

                  {data.status === "Approved" && (
                    <ShieldCheck size={19} className="text-green-600" />
                  )}
                </div>

                <p className="mt-1 text-sm text-secondary-text">
                  {data.serviceCategoryName || "Professional"}
                </p>
              </div>
            </div>

            <span
              className={`flex w-fit items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${status.className}`}
            >
              <StatusIcon size={15} />
              {status.label}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-5">
            <div className="flex items-center gap-2 text-sm text-secondary-text">
              <Star size={17} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-primary-text">
                {Number(data.ratingAverage).toFixed(1)}
              </span>
              Rating
            </div>

            <div className="flex items-center gap-2 text-sm text-secondary-text">
              <BriefcaseBusiness size={17} />
              {data.completedJobsCount} jobs completed
            </div>

            <div className="flex items-center gap-2 text-sm text-secondary-text">
              <Power size={17} />
              <span
                className={
                  data.isAvailable ? "text-green-600" : "text-warning-color"
                }
              >
                {data.isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Notice */}
      <section
        className={`flex items-start gap-3 rounded-xl p-4 ${status.className}`}
      >
        <StatusIcon size={20} className="mt-0.5 shrink-0" />
        <div>
          <h3 className="text-sm font-semibold">
            Verification Status: {status.label}
          </h3>
          <p className="mt-1 text-sm opacity-80">{status.description}</p>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-primary-text">
          Professional Statistics
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>

                <p className="mt-4 text-2xl font-bold text-primary-text">
                  {stat.value}
                </p>

                <p className="mt-1 text-sm text-secondary-text">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personal Information */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-primary-text">
              Personal Information
            </h2>
            <p className="mt-1 text-sm text-secondary-text">
              Your contact and personal details.
            </p>
          </div>

          <UserRound size={21} className="text-primary-color" />
        </div>

        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 ">
          {information.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-secondary-text">{item.label}</p>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <p className="break-all text-sm font-medium text-primary-text">
                      {item.value}
                    </p>

                    {item.verified !== undefined && (
                      <span
                        className={`text-xs ${
                          item.verified ? "text-green-600" : "text-amber-600"
                        }`}
                      >
                        {item.verified ? "Verified" : "Unverified"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Professional Bio */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary-color">
            <BriefcaseBusiness size={20} />
          </div>

          <div>
            <h2 className="font-bold text-primary-text">Professional Bio</h2>
            <p className="text-xs text-secondary-text">
              About your professional experience and services.
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-secondary-text">
          {data.bio || "No professional bio has been added yet."}
        </p>
      </section>

      {/* Account Information */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-bold text-primary-text">Account Information</h2>

        <div className="mt-5 space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <span className="text-sm text-secondary-text">data ID</span>
            <span className="break-all text-sm font-medium text-primary-text">
              {data.providerProfileId}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <span className="text-sm text-secondary-text">
              Email Confirmation
            </span>
            <span
              className={`text-sm font-medium ${
                data.emailConfirmed ? "text-green-600" : "text-amber-600"
              }`}
            >
              {data.emailConfirmed ? "Confirmed" : "Not confirmed"}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
