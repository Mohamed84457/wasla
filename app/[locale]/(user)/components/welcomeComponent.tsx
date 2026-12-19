"use client";

import { useAppSelector } from "@/app/hooks/redux";
import { resolveImage } from "@/app/utils/resolveImage";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { BadgeCheck, MapPin, Sparkles } from "lucide-react";

interface IWelcomePage {
  userId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  emailConfirmed: boolean;
  profileImageUrl: string | null;
  addressText: string;
}

export default function WelcomeComponent(user: IWelcomePage) {
  const profileImage = resolveImage(
    user.profileImageUrl,
    "/placeholder/user.png",
  );

  const firstName = user.fullName?.trim().split(/\s+/)[0] || "there";

  return (
    <header className="w-full space-y-5">
      {/* Dashboard heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
            Wasla Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your services and stay connected with your community.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Overview
        </span>
      </div>

      {/* Welcome Hero */}
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-primary-color via-primary-color to-secondary-color p-5 text-white shadow-lg shadow-primary-color/15 sm:p-8">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-20 right-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* User information */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-white/60 shadow-lg sm:h-20 sm:w-20">
              <AvatarImage
                src={profileImage}
                alt={user.fullName || "User"}
                className="object-cover"
              />
              <AvatarFallback className="bg-white/20 text-xl font-bold text-white">
                {firstName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-2">
              <p className="text-sm font-medium text-white/80">Welcome back,</p>

              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {firstName}!
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                {user.emailConfirmed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white">
                    <BadgeCheck size={14} />
                    Verified Account
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-medium text-white">
                    <Sparkles size={13} />
                    Email Not Verified
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Location information */}
          {user.addressText && (
            <div className="flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm text-white/90 backdrop-blur-sm sm:self-center">
              <MapPin size={17} />
              <span className="max-w-48 truncate">{user.addressText}</span>
            </div>
          )}
        </div>

        {/* Welcome message */}
        <div className="relative mt-8 border-t border-white/20 pt-5">
          <h3 className="text-lg font-semibold sm:text-xl">
            What can we help you with today?
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            Find trusted professionals, report public issues in your area, and
            make a difference in your community.
          </p>
        </div>
      </div>
    </header>
  );
}
