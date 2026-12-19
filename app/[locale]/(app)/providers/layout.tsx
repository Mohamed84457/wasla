"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { Logs, MapPinned, ArrowRight } from "lucide-react";

export default function ProvidersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();

  const isListPage = pathName === "/providers";
  const isMapPage = pathName === "/providers/map";

  return (
    <div className="min-h-screen bg-gray-50/60 p-3 sm:p-5 lg:p-6">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Header */}
        <header className="relative mb-6 overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:p-6">
          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-primary-color/[0.05] blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Title */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary-color" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary-text">
                  Wasla Marketplace
                </span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
                Find Providers
              </h2>

              <p className="max-w-lg text-sm leading-relaxed text-secondary-text sm:text-base">
                Discover trusted{" "}
                <span className="font-semibold text-secondary-color">
                  professionals
                </span>{" "}
                and find the right expert for your needs.
              </p>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Provider views"
              className="flex   w-full items-center rounded-xl border border-gray-200 bg-gray-50 p-1.5 sm:w-auto"
            >
              <Link
                href="/providers"
                aria-current={isListPage ? "page" : undefined}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 sm:flex-none ${
                  isListPage
                    ? "bg-primary-color text-white shadow-md shadow-primary-color/20"
                    : "text-secondary-text hover:bg-white hover:text-primary-color"
                }`}
              >
                <Logs size={19} />
                <span className=" hidden lg:block">List View</span>
              </Link>

              <Link
                href="/providers/map"
                aria-current={isMapPage ? "page" : undefined}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 sm:flex-none ${
                  isMapPage
                    ? "bg-primary-color text-white shadow-md shadow-primary-color/20"
                    : "text-secondary-text hover:bg-white hover:text-primary-color"
                }`}
              >
                <MapPinned size={19} />
                <span className=" hidden lg:block">Map View</span>
              </Link>
            </nav>
          </div>
        </header>

        {/* Page Content */}
        <main>{children}</main>
      </div>
    </div>
  );
}
