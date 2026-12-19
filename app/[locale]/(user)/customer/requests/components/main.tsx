"use client";

import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { useEffect } from "react";

// Thunks
import { getServiceRequests } from "@/app/features/serviceRequests/serviceRequestsThunks";

// Navigation
import { useSearchParams } from "next/navigation";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

// UI
import { Skeleton } from "@/components/ui/skeleton";
import RequestsError from "./ErrorComponent";
import RequestCard from "./cardServiceRequest";
import { getRequestsQueries } from "../utils/extractRequestsQueries";
import { PaginationCard } from "@/app/components/Ui/Home/pagination";

// Icons
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Inbox,
} from "lucide-react";
import Image from "next/image";

const filters = [
  { label: "All", value: undefined, icon: ClipboardList },
  { label: "Pending", value: 1, icon: Clock3 },
  { label: "In Progress", value: 4, icon: RefreshCw },
  { label: "Completed", value: 5, icon: CheckCircle2 },
  { label: "Cancelled", value: 6, icon: XCircle },
];

export default function RequestsComponents() {
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const router = useRouter();

  const queries = getRequestsQueries(searchParams);

  const { error, loading, serviceRequests } = useAppSelector(
    (state) => state.serviceRequests,
  );

  const { user, isInitializing, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  const dispatch = useAppDispatch();

  // Fetch requests
  useEffect(() => {
    if (!user) return;

    const fetchRequests = async () => {
      try {
        await dispatch(getServiceRequests(queries)).unwrap();
      } catch {
        // Error handled by Redux
      }
    };

    fetchRequests();
  }, [dispatch, searchParams, user]);

  // Update URL filters
  const handleFilter = (status?: number) => {
    const params = new URLSearchParams(searchParams);

    params.delete("status");
    params.delete("Status");

    if (status !== undefined) {
      params.set("status", String(status));
    }

    params.set("page", "1");

    router.push(`${pathName}?${params.toString()}`);
  };

  // Pagination
  const updatePage = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(page));
    router.push(`${pathName}?${params.toString()}`);
  };

  const handleClickNextPage = () => {
    if (serviceRequests?.hasNextPage) {
      updatePage(Number(serviceRequests.page) + 1);
    }
  };

  const handleClickPreviousPage = () => {
    if (serviceRequests?.hasPreviousPage) {
      updatePage(Number(serviceRequests.page) - 1);
    }
  };

  const handleSelectPageSize = (pageSize: number | null) => {
    if (
      !pageSize ||
      pageSize < 1 ||
      pageSize > 100 ||
      pageSize === serviceRequests?.pageSize
    )
      return;

    const params = new URLSearchParams(searchParams);
    params.set("pageSize", String(pageSize));
    params.set("page", "1");

    router.push(`${pathName}?${params.toString()}`);
  };

  const handleSelectPage = (page: number | null) => {
    if (
      !page ||
      page < 1 ||
      page > Number(serviceRequests?.totalPages) ||
      page === serviceRequests?.page
    )
      return;

    updatePage(page);
  };

  const isPageLoading = loading || isInitializing || isLoading || !user;

  // Loading
  if (isPageLoading) {
    return (
      <main className="mx-auto max-w-7xl space-y-7 p-4 md:p-8">
        <Skeleton className="h-36 w-full rounded-2xl" />

        <div className="flex gap-3 overflow-hidden">
          {[1, 2, 3, 4].map((item) => (
            <Skeleton key={item} className="h-12 min-w-28 flex-1 rounded-xl" />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <Skeleton key={item} className="h-52 rounded-2xl" />
          ))}
        </div>
      </main>
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <RequestsError
          onRetry={async () => {
            await dispatch(getServiceRequests(queries)).unwrap();
          }}
          isRetrying={loading}
          message={error || "Failed to load requests"}
        />
      </div>
    );
  }

  const requests = serviceRequests?.items ?? [];
  const currentStatus = Number(queries.status);

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-8 p-4 pb-12 md:p-8">
      {/* Header */}
      <header className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-white p-6 md:p-9">
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#0784cc]">
              <ClipboardList size={18} />
              MY DASHBOARD
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
              My Service Requests
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-gray-500 md:text-base">
              Track your requests, monitor their progress, and stay updated on
              every service.
            </p>
          </div>

          <div className="flex min-w-40 items-center gap-3 rounded-xl border border-blue-100 bg-white p-4 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0784cc]">
              <ClipboardList size={23} />
            </div>

            <div>
              <p className="text-2xl font-bold text-gray-900">
                {serviceRequests?.totalCount ?? requests.length}
              </p>
              <p className="text-xs text-gray-500">Total requests</p>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Filter Requests</h2>
          <p className="mt-1 text-sm text-gray-500">
            Find your requests by their current status.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => {
            const Icon = filter.icon;

            const isActive =
              filter.value === undefined
                ? !queries.status
                : currentStatus === filter.value;

            return (
              <button
                key={filter.label}
                onClick={() => handleFilter(filter.value)}
                className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-[#0784cc] bg-[#0784cc] text-white shadow-md shadow-blue-200"
                    : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-[#0784cc]"
                }`}
              >
                <Icon size={17} />
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Requests */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {filters.find(
                (f) => f.value === (queries.status ? currentStatus : undefined),
              )?.label ?? "All Requests"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Showing {requests.length} of{" "}
              {serviceRequests?.totalCount ?? requests.length} requests
            </p>
          </div>
        </div>

        {/* Empty state */}
        {requests.length === 0 ? (
          /* Empty state */
          <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-muted/20 px-5 py-8 text-center">
            <Image
              src="/app/empety-page.png"
              height={180}
              width={220}
              className="h-36 w-auto object-contain sm:h-44"
              alt="No customer reviews"
            />

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-primary-text">
                No requests found
              </h3>
              <p className="max-w-sm text-sm leading-6 text-secondary-text">
                There are no requests matching this filter. Try selecting
                another status to see your requests or request a services
              </p>
              <Link
                href="/services"
                className="p-2 rounded-md  bg-[#0784cc] hover:bg-[#0674b5] hover:shadow-md"
              >
                services
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {requests.map((request) => (
              <RequestCard
                key={request.id}
                role="Citizen"
                request={request}
                onViewDetails={() =>
                  router.push(`/customer/requests/${request.id}`)
                }
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {serviceRequests && requests.length > 0 && (
          <div className="flex justify-center pt-5">
            <PaginationCard
              name="Service requests"
              page={serviceRequests.page}
              hasNextPage={serviceRequests.hasNextPage}
              hasPreviousPage={serviceRequests.hasPreviousPage}
              pageSize={serviceRequests.pageSize}
              totalPage={serviceRequests.totalPages}
              handleClickNextPage={handleClickNextPage}
              handleClickPreviousPage={handleClickPreviousPage}
              handleSelectPage={handleSelectPage}
              handleSelectPageSize={handleSelectPageSize}
            />
          </div>
        )}
      </section>
    </main>
  );
}
