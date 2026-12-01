"use client";

import { useEffect, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import { useAppSelector } from "@/app/hooks/redux";
import { applicationType } from "@/app/types/provider";
import providerService from "@/app/services/provider.service";

const AccountProfileCard = () => {
  const { user } = useAppSelector((state) => state.auth);

  const [application, setApplication] = useState<applicationType | null>(null);
  const [loading, setLoading] = useState(false);

  const isProvider = user?.roles?.includes("Provider") ?? false;

  useEffect(() => {
    if (!isProvider) {
      setApplication(null);
      return;
    }

    let isMounted = true;

    const fetchApplication = async () => {
      setLoading(true);

      try {
        const { data } = await providerService.getApplication();

        if (isMounted) {
          setApplication(data);
        }
      } catch {
        if (isMounted) {
          setApplication(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchApplication();

    return () => {
      isMounted = false;
    };
  }, [isProvider]);

  const fullName = user?.fullName || "User";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const roles = user?.roles ?? [];

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const profileImage = user?.profileImageUrl
    ? user.profileImageUrl.startsWith("http")
      ? user.profileImageUrl
      : `${apiUrl}${user.profileImageUrl}`
    : undefined;

  const statusConfig = {
    Incomplete: {
      label: "Incomplete verification",
      variant: "secondary" as const,
      color: "border-info-color",
    },
    Pending: {
      label: "Verification pending",
      variant: "secondary" as const,
      color: "border-warning-color",
    },
    Approved: {
      label: "Verified provider",
      variant: "secondary" as const,
      color: "border-success-color",
    },
    Rejected: {
      label: "Verification rejected",
      variant: "destructive" as const,
      color: "border-destructive",
    },
    Suspended: {
      label: "Account suspended",
      variant: "destructive" as const,
      color: "border-destructive",
    },
  };

  const status = application?.status ? statusConfig[application.status] : null;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center">
      {/* Profile image */}
      <Avatar
        className={`h-16 w-16 shrink-0 border-4 ${
          status?.color ?? "border-border"
        }`}
      >
        <AvatarImage src={profileImage} alt={fullName} />

        <AvatarFallback className="bg-accent text-lg font-bold text-primary-color">
          {initials}
        </AvatarFallback>
      </Avatar>

      {/* User information */}
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-bold text-primary-text">{fullName}</h2>

        <p className="mt-1 text-sm text-secondary-text">{user?.email}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {roles.map((role) => (
            <Badge
              key={role}
              variant="secondary"
              className="bg-accent text-primary-color"
            >
              {role}
            </Badge>
          ))}

          {isProvider && (
            <>
              {loading ? (
                <Badge variant="outline">Loading verification...</Badge>
              ) : status ? (
                <Badge variant={status.variant}>{status.label}</Badge>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountProfileCard;
