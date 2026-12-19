"use client";
import CategorySelect from "@/app/components/Ui/Home/dropDown";
import categoryService from "@/app/services/category.service";
import providerService from "@/app/services/provider.service";
import { VistorCategory } from "@/app/types/category";
import { VistorProviderResponse } from "@/app/types/provider";
import { getUserLocation } from "@/app/utils/getCurrentLocation";
import { resolveImage } from "@/app/utils/resolveImage";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { ChartColumnBig, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProvidersQueries } from "../utils/extractProvidersQueries";
import { useAppSelector } from "@/app/hooks/redux";

function HeroIllustration() {
  return (
    <div className="relative flex h-[393.94px] w-full max-w-[424px] shrink-0 items-center justify-center rounded-[24px] bg-gradient-to-br from-[#0379C2]/10 via-[#0379C2]/5 to-transparent p-6">
      {/* Decorative circles */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[#0379C2]/10 blur-xl" />
      <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-full bg-[#E1BC6E]/20 blur-xl" />

      {/* Main Custom SVG Illustration */}
      <svg
        viewBox="0 0 360 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-sm"
      >
        {/* Background Soft Blob */}
        <ellipse cx="180" cy="276" rx="135" ry="18" fill="#E5E7EB" />
        <circle cx="180" cy="148" r="108" fill="#0379C2" fillOpacity="0.08" />

        {/* Support / Technician Character */}
        {/* Torso */}
        <path
          d="M116 254C116 218.654 144.654 190 180 190C215.346 190 244 218.654 244 254V268H116V254Z"
          fill="#0379C2"
        />
        {/* Collar */}
        <path d="M162 190L180 214L198 190H162Z" fill="#FFFFFF" />

        {/* Neck & Head */}
        <rect x="169" y="160" width="22" height="32" rx="11" fill="#F8C4A8" />
        <circle cx="180" cy="134" r="36" fill="#FFCEB4" />

        {/* Cap / Hardhat */}
        <path
          d="M144 128C144 108.118 160.118 92 180 92C199.882 92 216 108.118 216 128H144Z"
          fill="#263238"
        />
        <rect x="138" y="124" width="88" height="8" rx="4" fill="#0379C2" />

        {/* Headset */}
        <path
          d="M142 134C142 113.013 159.013 96 180 96C200.987 96 218 113.013 218 134"
          stroke="#263238"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="136" y="126" width="10" height="22" rx="5" fill="#0379C2" />
        <rect x="214" y="126" width="10" height="22" rx="5" fill="#0379C2" />
        <path
          d="M218 144C218 154 206 158 192 158"
          stroke="#263238"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Eyes & Smile */}
        <circle cx="168" cy="134" r="3.2" fill="#263238" />
        <circle cx="192" cy="134" r="3.2" fill="#263238" />
        <path
          d="M171 146C174 150 186 150 189 146"
          stroke="#263238"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Desk & Laptop */}
        <rect x="76" y="252" width="208" height="14" rx="7" fill="#263238" />
        <path
          d="M132 214H228L236 252H124L132 214Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <circle cx="180" cy="233" r="8" fill="#0379C2" />

        {/* Floating Badge: 24/7 */}
        <g>
          <rect
            x="232"
            y="54"
            width="86"
            height="44"
            rx="12"
            fill="#FFFFFF"
            stroke="#0379C2"
            strokeWidth="2"
          />
          <text
            x="275"
            y="81"
            textAnchor="middle"
            fill="#0379C2"
            fontSize="16"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            24/7
          </text>
        </g>

        {/* Floating Badge: Verified Rating */}
        <g>
          <rect
            x="40"
            y="78"
            width="88"
            height="44"
            rx="12"
            fill="#FFFFFF"
            stroke="#E1BC6E"
            strokeWidth="2"
          />
          <polygon
            points="66,91 69,97 76,98 71,103 72,110 66,106 60,110 61,103 56,98 63,97"
            fill="#E1BC6E"
          />
          <text
            x="96"
            y="105"
            textAnchor="middle"
            fill="#263238"
            fontSize="15"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            4.9
          </text>
        </g>

        {/* Floating Wrench Icon */}
        <g>
          <circle cx="66" cy="176" r="22" fill="#0379C2" />
          <path
            d="M73 169C70.5 166.5 66.8 166.1 63.9 167.8L67.5 171.4L64.4 174.5L60.8 170.9C59.1 173.8 59.5 177.5 62 180C64.3 182.3 67.7 182.8 70.5 181.5L76.2 187.2C77 188 78.3 188 79.1 187.2L80.2 186.1C81 185.3 81 184 80.2 183.2L74.5 177.5C75.8 174.7 75.3 171.3 73 169Z"
            fill="#FFFFFF"
          />
        </g>
      </svg>

      {/* Bottom Floating Pill */}
      <div className="absolute bottom-4 flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-[#263238] shadow-md">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        <span>Verified Professionals Ready</span>
      </div>
    </div>
  );
}

export default function ProvidersListPage() {
  const { user, isInitializing, isLoading } = useAppSelector(
    (state) => state.auth,
  );
  const [providers, setProviders] = useState<VistorProviderResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [categories, setCategories] = useState<{ id: string; name: string }[]>([
    { id: "All", name: "All categories" },
  ]);
  const [nearMe, setNearMe] = useState<boolean>(false);
  const [location, setLoaction] = useState<{
    latitude: number;
    longitude: number;
    timestamp: number;
  } | null>();
  // rating data
  const ratingData = [
    { id: "All", name: "All" },
    { id: "0", name: "0" },
    { id: "1", name: "1" },
    { id: "2", name: "2" },
    { id: "3", name: "3" },
    { id: "4", name: "4" },
    { id: "5", name: "5" },
  ];
  //   unity category response
  const unityCategoriesReponse = (data: VistorCategory[]) => {
    if (!data) return null;
    const filteredData = data.map((c) => ({ id: c.id, name: c.name }));
    return filteredData;
  };

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const queries = getProvidersQueries(searchParams);

  // handel update query
  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(key, value);

    router.push(`${pathName}?${params.toString()}`);
  };
  //   handle delete params
  const deleteParams = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete(key);
    params.set("Page", "1");

    router.push(`${pathName}?${params.toString()}`);
  };

  // get providers
  useEffect(() => {
    let isMounted = true;
    const getProviders = async () => {
      setLoading(true);
      setError(null);
      setProviders(null);
      try {
        const { data } = await providerService.getAllProviders(queries);
        console.log(data);
        if (isMounted) {
          setProviders(data);
        }
      } catch (err) {
        setError("Faild to fetched providers");
        showToast({
          title: "Providers page",
          description: "Faild to fetched providers",
          type: "error",
        });
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    getProviders();
    return () => {
      isMounted = false;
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
  }, [searchParams]);

  // handle change nearme
  useEffect(() => {
    const hasLocation = searchParams.has("Lat") && searchParams.has("Lng");

    setNearMe(hasLocation);
  }, [searchParams]);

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
          type: "warning",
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
    } else {
      params.delete("Lat");
      params.delete("Lng");
      params.delete("RadiusM");
    }

    router.push(`${pathName}?${params.toString()}`);
  };

  //   handle Select category
  const handleSelectCategory = (id: string) => {
    if (id == "All") {
      deleteParams("Category");
    } else {
      updateParams("Category", id);
    }
  };

  //   handle Select Rating
  const handleSelectRating = (id: string) => {
    if (id == "All") {
      deleteParams("MinRating");
    } else {
      updateParams("MinRating", id);
    }
  };

  if (loading || !providers) {
    return (
      <div className="min-h-screen w-full flex flex-col gap-4 ">
        <Skeleton className="w-full h-30" />
        <Skeleton className="w-full h-50" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 ">
          <Skeleton className="w-full h-48" />
          <Skeleton className="w-full h-48" />
          <Skeleton className="w-full h-48" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-6 py-[50px] font-['Rubik',sans-serif]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col gap-[40px]">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl border border-primary-color/10 bg-gradient-to-br from-primary-color/[0.07] via-white to-secondary-color/[0.06] p-6 sm:p-8 lg:flex-row lg:p-10">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-color/[0.05] blur-3xl" />

          <div className="relative z-10 flex w-full max-w-2xl flex-col gap-6">
            <div className="flex w-fit items-center gap-2 rounded-full border border-primary-color/15 bg-white px-3 py-1.5 text-xs font-semibold text-primary-color shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Trusted Professionals
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-primary-text sm:text-4xl lg:text-5xl">
                Find the Right
                <span className="block text-primary-color">
                  Service Professional
                </span>
                for Your Needs
              </h1>

              <p className="max-w-xl text-sm leading-7 text-secondary-text sm:text-base">
                Discover skilled and trusted professionals near you. Compare
                ratings, explore categories, and find the right expert for your
                next task.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-secondary-text">
              <span className="flex items-center gap-2">
                <Star size={16} className="fill-yellow-400 text-yellow-500" />
                Quality Professionals
              </span>
              <span className="h-1 w-1 rounded-full bg-gray-400" />
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-color" />
                Find Nearby Experts
              </span>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-[350px] lg:max-w-[380px]">
            <HeroIllustration />
          </div>
        </section>

        {/* Bottom Section: Filter Pills + Provider Cards */}
        <section className="flex w-full flex-col gap-[40px]">
          {/* Filters */}
          <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-primary-text">
                  Find Your Professional
                </h2>
                <p className="mt-1 text-sm text-secondary-text">
                  Narrow down your search using filters.
                </p>
              </div>

              <span className="rounded-lg bg-primary-color/10 px-3 py-1.5 text-xs font-semibold text-primary-color">
                Filters
              </span>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex-1">
                <CategorySelect
                  data={categories}
                  icon={ChartColumnBig}
                  label="Category"
                  placeholder="All categories"
                  onSelect={handleSelectCategory}
                />
              </div>

              <div className="flex-1">
                <CategorySelect
                  data={ratingData}
                  icon={Star}
                  iconStyle="text-yellow-500"
                  label="Rating"
                  placeholder="Minimum rating"
                  onSelect={handleSelectRating}
                />
              </div>

              {/* Near Me */}
              <div className="flex flex-1 items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 transition-colors hover:border-primary-color/30">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-color/10 text-primary-color">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-primary-text">
                      Near Me
                    </p>
                    <p className="text-xs text-secondary-text">Within 10 km</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-label="Show providers near me"
                  aria-checked={nearMe}
                  disabled={loading}
                  onClick={handelGetNearSearvice}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                    nearMe ? "bg-primary-color" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
                      nearMe ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Providers Cards Row */}
          {!loading && !error && providers.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {providers.map((provider) => (
                <article
                  key={provider.id}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-color/30 hover:shadow-xl hover:shadow-primary-color/5"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-gray-100">
                    <img
                      src={resolveImage(
                        provider.profileImageUrl,
                        "/placeholder/provider.png",
                      )}
                      alt={provider.legalFullName}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />

                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary-color shadow-sm">
                      Professional
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-4 p-4">
                    <div>
                      <h3 className="truncate text-lg font-semibold text-primary-text transition-colors group-hover:text-primary-color">
                        {provider.legalFullName}
                      </h3>
                    </div>
                    {isInitializing || isLoading ? (
                      <Skeleton className="w-full h-20" />
                    ) : (
                      <Link
                        href={user ? `/professional/${provider.id}` : "/login"}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-color px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.98]"
                      >
                        View Profile
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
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
                  No providers yet
                </h3>
                <p className="max-w-sm text-sm leading-6 text-secondary-text">
                  the active providers will appear here soon.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
