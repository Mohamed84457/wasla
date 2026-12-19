
"use client";

import { useEffect, useState } from "react";
import WelcomeComponent from "./welcomeComponent";
import { welcomeDashboardType } from "@/app/types/citizen";
import citizenService from "@/app/services/citizen.service";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowUpRight,
  CircleCheckBig,
  Logs,
  Megaphone,
  Search,
  CirclePlus,
  Sparkles,
  Mail,
  Phone,
  MapPinHouse,
  BadgeCheck,
  AlertCircle,
  UserRound,
  RefreshCw,
} from "lucide-react";
import { Link } from "@/i18n/navigation";


const icons = {
  Logs,
  CircleCheckBig,
  Search,
  ArrowUpRight,
  Megaphone,
  CirclePlus,
  Sparkles,
};

type IconName = keyof typeof icons;

const ShowCard = ({
  icon,
  number,
  label,
  description,
  color,
}: {
  icon: IconName;
  number: number;
  label: string;
  description: string;
  color: string;
}) => {
  const Icon = icons[icon];

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-color/30 hover:shadow-lg sm:p-6">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-primary-color/[0.035] transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-secondary-text">
            {label}
          </p>

          <p className="text-3xl font-bold tracking-tight text-primary-text sm:text-4xl">
            {number.toLocaleString()}
          </p>
        </div>

        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-color/[0.08] transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-color/15">
          <Icon size={23} className={color} />
        </div>
      </div>

      <div className="relative mt-5 flex items-center gap-2 border-t border-border pt-3">
        <span className="size-1.5 rounded-full bg-primary-color" />
        <p className="text-xs text-secondary-text">{description}</p>
      </div>
    </article>
  );
};


type QuickNavigatorProps = {
  href: string;
  icon1: IconName;
  icon2: IconName;
  label: string;
  description: string;
  color: "blue" | "teal" | "orange" | "purple";
};

const navigatorColors = {
  blue: {
    card: "hover:border-blue-500/40",
    icon: "bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/15",
    arrow: "text-blue-500",
  },
  teal: {
    card: "hover:border-teal-500/40",
    icon: "bg-teal-500/10 text-teal-500 group-hover:bg-teal-500/15",
    arrow: "text-teal-500",
  },
  orange: {
    card: "hover:border-orange-500/40",
    icon: "bg-orange-500/10 text-orange-500 group-hover:bg-orange-500/15",
    arrow: "text-orange-500",
  },
  purple: {
    card: "hover:border-purple-500/40",
    icon: "bg-purple-500/10 text-purple-500 group-hover:bg-purple-500/15",
    arrow: "text-purple-500",
  },
};

const QuickNavigator = ({
  href,
  icon1,
  icon2,
  label,
  description,
  color,
}: QuickNavigatorProps) => {
  const Icon1 = icons[icon1];
  const Icon2 = icons[icon2];
  const styles = navigatorColors[color];

  return (
    <Link
      href={href}
      className={`group flex min-w-0 items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-5 ${styles.card}`}
    >
      <div
        className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${styles.icon}`}
      >
        <Icon1 size={23} strokeWidth={2} />
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="truncate font-semibold text-primary-text transition-colors group-hover:text-primary-color">
          {label}
        </h4>

        <p className="mt-1 text-xs leading-relaxed text-secondary-text sm:text-sm">
          {description}
        </p>
      </div>

      <Icon2
        size={19}
        className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${styles.arrow}`}
      />
    </Link>
  );
};

interface QuickNavigatorsData {
  label: string;
  description: string;
  href: string;
  icon1: IconName;
  icon2: IconName;
  color: QuickNavigatorProps["color"];
}

// navigator data
const QuickNavigatorsData: QuickNavigatorsData[] = [
  {
    label: "Find a Service",
    description: "Discover trusted professionals near you.",
    href: "/services",
    icon1: "Search",
    icon2: "ArrowUpRight",
    color: "blue",
  },
  {
    label: "My Requests",
    description: "Manage and track your service requests.",
    href: "/customer/requests",
    icon1: "CirclePlus",
    icon2: "ArrowUpRight",
    color: "orange",
  },
  {
    label: "Public Reports",
    description: "Help improve your local community.",
    href: "/publicReports",
    icon1: "Megaphone",
    icon2: "ArrowUpRight",
    color: "teal",
  },
  {
    label: "Wasla AI",
    description: "Get smart assistance whenever you need it.",
    href: "/ai-chat",
    icon1: "Sparkles",
    icon2: "ArrowUpRight",
    color: "purple",
  },
];


const AccountItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) => {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-3 transition-colors hover:bg-muted/40 sm:p-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-color/10 text-primary-color">
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-secondary-text">{label}</p>
        <p className="mt-1 truncate text-sm font-semibold text-primary-text">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
};

function DashboardSkeleton() {
  return (
    <div className="w-full space-y-6 p-1">
      <div className="space-y-2">
        <Skeleton className="h-8 w-52 rounded-lg" />
        <Skeleton className="h-4 w-72 max-w-full rounded-lg" />
      </div>

      <Skeleton className="h-56 w-full rounded-3xl" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Skeleton className="h-36 rounded-2xl" />
        <Skeleton className="h-36 rounded-2xl" />
      </div>

      <div className="space-y-3">
        <Skeleton className="h-7 w-40 rounded-lg" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 rounded-2xl" />
          ))}
        </div>
      </div>

      <Skeleton className="h-64 w-full rounded-2xl" />
    </div>
  );
}

export default function MainUserDashboard() {
  const [citizenData, setCitizenData] =
    useState<welcomeDashboardType | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const getCitizenData = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await citizenService.welcomeDashboard();

        if (isMounted) {
          setCitizenData(data);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your dashboard. Please try again.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getCitizenData();

    return () => {
      isMounted = false;
    };
  }, [retry]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !citizenData) {
    return (
      <div className="flex min-h-[400px] w-full flex-col items-center justify-center rounded-3xl border border-border bg-card p-6 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <AlertCircle size={30} />
        </div>

        <h2 className="text-lg font-bold text-primary-text">
          Unable to load dashboard
        </h2>

        <p className="mt-2 max-w-sm text-sm text-secondary-text">
          {error || "We couldn't retrieve your account information."}
        </p>

        <button
          type="button"
          onClick={() => setRetry((prev) => prev + 1)}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-color px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg active:scale-95"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-7 p-1 pb-10 sm:space-y-9 sm:p-3">
      {/* Welcome Section */}
      <WelcomeComponent
        addressText={citizenData.addressText}
        email={citizenData.email}
        fullName={citizenData.fullName}
        emailConfirmed={citizenData.emailConfirmed}
        phoneNumber={citizenData.phoneNumber}
        profileImageUrl={citizenData.profileImageUrl}
        userId={citizenData.userId}
      />

      {/* Statistics */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-primary-text sm:text-xl">
              Your Activity
            </h2>
            <p className="mt-1 text-sm text-secondary-text">
              A quick overview of your service requests.
            </p>
          </div>

          <span className="rounded-full bg-primary-color/10 px-3 py-1 text-xs font-semibold text-primary-color">
            All Time
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ShowCard
            icon="Logs"
            number={citizenData.totalServiceRequests}
            label="Total Requests"
            description="All your submitted service requests"
            color="text-blue-500"
          />

          <ShowCard
            icon="CircleCheckBig"
            number={citizenData.completedServiceRequests}
            label="Completed Requests"
            description="Successfully completed services"
            color="text-emerald-500"
          />
        </div>
      </section>

      {/* Quick Navigators */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-primary-text sm:text-xl">
            Quick Access
          </h2>
          <p className="mt-1 text-sm text-secondary-text">
            Everything you need, just one click away.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {QuickNavigatorsData.map((item) => (
            <QuickNavigator
              key={item.href}
              href={item.href}
              icon1={item.icon1}
              icon2={item.icon2}
              label={item.label}
              description={item.description}
              color={item.color}
            />
          ))}
        </div>
      </section>

      {/* Account Information */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        {/* Section Heading */}
        <div className="flex items-center gap-3 border-b border-border p-5 sm:p-6">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-color/10 text-primary-color">
            <UserRound size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-bold text-primary-text sm:text-lg">
              Account Information
            </h2>
            <p className="mt-1 text-xs text-secondary-text sm:text-sm">
              Your personal and contact information.
            </p>
          </div>

          {citizenData.emailConfirmed ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <BadgeCheck size={15} />
              Verified
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <AlertCircle size={15} />
              Unverified
            </span>
          )}
        </div>

        {/* Account Details */}
        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:p-6">
          <AccountItem
            icon={Mail}
            label="Email Address"
            value={citizenData.email}
          />

          <AccountItem
            icon={Phone}
            label="Phone Number"
            value={citizenData.phoneNumber}
          />

          <div className="sm:col-span-2">
            <AccountItem
              icon={MapPinHouse}
              label="Address"
              value={citizenData.addressText || "No address added"}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
