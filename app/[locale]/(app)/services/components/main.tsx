"use client";
// types
import { getServicesResponse } from "@/app/types/services";
// services
import servicesService from "@/app/services/services.service";

//utils
import { getErrorMessage } from "@/app/utils/getErrorMessage";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getServiceQueries } from "../utils/extractQuerys";
import { usePathname, useRouter } from "@/i18n/navigation";
// components
import { Skeleton } from "@/components/ui/skeleton";
import ServiceCard from "./serviceCard";
import CategorySelect from "@/app/components/Ui/Home/dropDown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// icons
import {
  Search,
  ChartColumnBig,
  Star,
  Tag,
  ArrowDownUp,
  MapPin,
  Wrench,
} from "lucide-react";
import { VistorCategory } from "@/app/types/category";
import categoryService from "@/app/services/category.service";
import { getUserLocation } from "@/app/utils/getCurrentLocation";
import showToast from "@/app/utils/showToast";
import { PaginationCard } from "../../../../components/Ui/Home/pagination";

export default function ServicesComponent() {
  // categories
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([
    { id: "All", name: "All categories" },
  ]);
  // service
  const [services, setServices] = useState<getServicesResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");

  const [nearMe, setNearMe] = useState<boolean>(false);
  const [location, setLoaction] = useState<{
    latitude: number;
    longitude: number;
    timestamp: number;
  } | null>();

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const queries = getServiceQueries(
    new URLSearchParams(searchParams.toString()),
  );

  //   unity category response
  const unityCategoriesReponse = (data: VistorCategory[]) => {
    if (!data) return null;
    const filteredData = data.map((c) => ({ id: c.id, name: c.name }));
    return filteredData;
  };

  // handle change nearme
  useEffect(() => {
    const hasLocation = searchParams.has("Lat") && searchParams.has("Lng");

    setNearMe(hasLocation);
  }, [searchParams]);

  // get services
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await servicesService.getServices(queries);
        if (!cancelled) {
          setServices(data);
        }
      } catch (error) {
        if (!cancelled) {
          const err = getErrorMessage(error);
          showToast({
            title: "Service page",
            description: err ?? "Falid get services",
          });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  // get categoreis
  useEffect(() => {
    (async () => {
      try {
        const { data } = await categoryService.getAllCategories();
        const unitedCategories = unityCategoriesReponse(data) || [];
        setCategories((pre) => [
          { id: "All", name: "All categories" },
          ...unitedCategories,
        ]);
      } catch (error) {}
    })();
  }, []);

  // handel update query
  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(key, value);
    params.set("Page", "1");

    router.push(`${pathname}?${params.toString()}`);
  };
  //   handle delete params
  const deleteParams = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete(key);
    params.set("Page", "1");

    router.push(`${pathname}?${params.toString()}`);
  };

  //handle Select Page
  const handleSelectPage = (page: number | null) => {
    if (!page) return;

    updateParams("Page", String(page));
  };
  //handle Click Next Page
  const handleClickNextPage = () => {
    if (!services?.hasNextPage) return;
    const nextPage = String(Number(services?.page) + 1);
    const params = new URLSearchParams(searchParams);
    params.set("Page", nextPage);
    router.push(`${pathname}?${params}`);
  };
  //handle Click previous Page
  const handleClickPreviousPage = () => {
    if (!services?.hasPreviousPage) return;
    const previuosPage = Math.max(Number(services?.page) - 1, 0);
    const params = new URLSearchParams(searchParams);
    params.set("Page", String(previuosPage));
    router.push(`${pathname}?${params}`);
  };

  //handle Select Page size
  const handleSelectPageSize = (pageSize: number | null) => {
    if (!pageSize) return;

    updateParams("PageSize", String(pageSize));
  };

  //   handle search
  const handleSearch = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (search.trim()) {
      params.set("Search", search.trim());
    } else {
      params.delete("Search");
    }

    params.set("Page", "1");

    router.push(`${pathname}?${params.toString()}`);
  };

  //   handle Select Rating
  const handleSelectRating = (id: string) => {
    if (id == "All") {
      deleteParams("MinRating");
    } else {
      updateParams("MinRating", id);
    }
  };
  //   handle Select price
  const handleSelectMaxPrice = (id: string) => {
    if (id == "All") {
      deleteParams("MaxPrice");
    } else {
      updateParams("MaxPrice", id);
    }
  };
  //   handle Select sored
  const handleSelectSorted = (id: string) => {
    if (id == "No filter") {
      deleteParams("Sort");
    } else {
      const hasLocation =
        Boolean(location) ||
        Boolean(searchParams.get("Lat") && searchParams.get("Lng"));
      if (!hasLocation) {
        showToast({
          title: "Service Page",
          description: "loaction required when sorted bt location",
          type: "warning",
        });
      } else {
        updateParams("Sort", id);
      }
    }
  };
  //   handle Select category
  const handleSelectCategory = (id: string) => {
    if (id == "All") {
      deleteParams("Category");
    } else {
      updateParams("Category", id);
    }
  };
  //   Get Near Searvice
  const handelGetNearSearvice = async () => {
    let currentLocation = location;

    if (!currentLocation) {
      currentLocation = await getUserLocation();

      if (!currentLocation) {
        showToast({
          title: "Service page",
          description:
            "Unable to get your location. Please enable location access.",
          type: "error",
        });
        return;
      }

      setLoaction(currentLocation);
    }

    const params = new URLSearchParams(searchParams.toString());

    if (!nearMe) {
      params.set("Lat", String(currentLocation.latitude));
      params.set("Lng", String(currentLocation.longitude));
      params.set("RadiusM", "10000");
      params.set("Page", "1");
    } else {
      params.delete("Lat");
      params.delete("Lng");
      params.delete("RadiusM");
      params.set("Page", "1");
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  // filter data
  const ratingData = [
    { id: "All", name: "All" },
    { id: "0", name: "0" },
    { id: "1", name: "1" },
    { id: "2", name: "2" },
    { id: "3", name: "3" },
    { id: "4", name: "4" },
    { id: "5", name: "5" },
  ];

  const pricingData = [
    { id: "All", name: "All" },
    { id: "100", name: "100$" },
    { id: "200", name: "200$" },
    { id: "300", name: "300$" },
    { id: "500$", name: "500$" },
    { id: "800$", name: "800$" },
    { id: "1000$", name: "1000$" },
    { id: "2000", name: "2000$" },
    { id: "4000", name: "4000$" },
    { id: "5000", name: "5000$" },
  ];
  const sortData = [
    { id: "No filter", name: "No filter" },
    { id: "price", name: "Price" },
    { id: "distance", name: "Distance" },
    { id: "rating", name: "Rating" },
  ];

  return (
    <div className="w-full space-y-7 py-5">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0784cc] to-[#05649e] p-6 sm:p-9 text-white shadow-sm">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-0 right-1/3 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
            <Wrench size={15} />
            WASLA Services
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Find the right service for you
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-lg">
              Discover trusted professionals, compare services, and find the
              perfect solution for your needs.
            </p>
          </div>

          {/* Search */}
          <div className="flex flex-col sm:flex-row gap-2 rounded-xl bg-white p-2 shadow-lg max-w-2xl">
            <div className="flex flex-1 items-center gap-2 px-2">
              <Search className="text-gray-400 shrink-0" size={20} />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder="What service are you looking for?"
                className="border-0 shadow-none focus-visible:ring-0 text-gray-800"
              />
            </div>

            <Button
              onClick={handleSearch}
              className="bg-[#0784cc] hover:bg-[#066da8] text-white sm:px-7"
            >
              <Search size={17} />
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold text-lg">Explore services</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Filter services to find exactly what you need.
            </p>
          </div>

          <div className="hidden sm:flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/40 p-2 text-[#0784cc]">
            <ChartColumnBig size={21} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <CategorySelect
            data={categories}
            icon={ChartColumnBig}
            label="Category"
            placeholder="All categories"
            onSelect={handleSelectCategory}
          />

          <CategorySelect
            data={ratingData}
            icon={Star}
            iconStyle="text-yellow-500"
            label="Rating"
            placeholder="Minimum rating"
            onSelect={handleSelectRating}
          />

          <CategorySelect
            data={pricingData}
            icon={Tag}
            iconStyle="text-blue-500"
            label="Price"
            placeholder="Maximum price"
            onSelect={handleSelectMaxPrice}
          />

          <CategorySelect
            data={sortData}
            icon={ArrowDownUp}
            label="Sort"
            placeholder="Sort services by"
            onSelect={handleSelectSorted}
          />
        </div>

        {/* Near me */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/40 p-2.5 text-[#0784cc]">
              <MapPin size={21} />
            </div>

            <div>
              <p className="font-medium text-sm">Services near me</p>
              <p className="text-xs text-muted-foreground mt-1">
                Find professionals within 10 km of your location
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={nearMe}
            disabled={loading}
            onClick={handelGetNearSearvice}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              nearMe ? "bg-[#0784cc]" : "bg-gray-300 dark:bg-gray-700"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
                nearMe ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>
      </section>

      {/* Services */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold">Available services</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Browse services offered by our professionals.
            </p>
          </div>

          {services && (
            <span className="text-sm text-muted-foreground">
              {services.items.length} services found
            </span>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-72 w-full rounded-xl" />
            ))}
          </div>
        ) : services?.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 px-4 text-center">
            <div className="rounded-full bg-blue-50 dark:bg-blue-950/40 p-4 text-[#0784cc] mb-4">
              <Search size={28} />
            </div>
            <h3 className="text-lg font-semibold">No services found</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm">
              We couldn't find services matching your search. Try adjusting your
              filters or search keywords.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {services?.items.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
            {/* Pagination */}

            <div className="flex  justify-center gap-1 my-2">
              {services && services?.items.length > 0 && (
                <PaginationCard
                  name="Service"
                  page={services.page}
                  pageSize={services.pageSize}
                  hasPreviousPage={services.hasPreviousPage}
                  hasNextPage={services.hasNextPage}
                  totalPage={services.totalPages}
                  handleSelectPage={handleSelectPage}
                  handleSelectPageSize={handleSelectPageSize}
                  handleClickNextPage={handleClickNextPage}
                  handleClickPreviousPage={handleClickPreviousPage}
                />
              )}
            </div>

            <p className="pb-5 text-center text-sm text-secondary-text">
              Page {services?.page} of {services?.totalPages} · Total
              categories: {services?.totalCount}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
