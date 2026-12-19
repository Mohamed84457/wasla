import Image from "next/image";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import OfferingCard from "./offeringServiceCard";
import { resolveImage } from "@/app/utils/resolveImage";
// icons
import { BadgeCheck, CircleX, Star } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { providerInfoType } from "@/app/types/provider";
import { useEffect, useState } from "react";
import {
  ReviewsProviderRequest,
  ReviewsProviderResponse,
} from "@/app/types/review";
import reviewsService from "@/app/services/reviews.service";
import CommentCard from "./commentCard";
import { Skeleton } from "@/components/ui/skeleton";
import { PaginationCard } from "../../../../../components/Ui/Home/pagination";
import { getReviewQueries } from "../../../providers/utils/extractReviewQuery";
import { useSearchParams } from "next/navigation";

function Stat({ label, value }: { label: string; value: string }) {
  // dt comes first in the DOM (good for screen readers); flex-col-reverse
  // shows the big number above its label.
  return (
    <div className="flex flex-col-reverse gap-0.5">
      <dt className="text-sm text-primary-text/60">{label}</dt>
      <dd className="text-xl font-semibold tabular-nums text-primary-text">
        {value}
      </dd>
    </div>
  );
}

export default function ProviderProfileDetails({
  provider,
}: {
  provider: providerInfoType;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const t = useTranslations("ProviderProfile");
  const [reviews, setReviews] = useState<ReviewsProviderResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // queries

  const reviewQueries = getReviewQueries(
    new URLSearchParams(searchParams.toString()),
  );

  // get provider reviews
  useEffect(() => {
    console.log(reviews);
    let isMounted = true;
    const getProviderReviews = async () => {
      setLoading(true);
      setError(null);
      setReviews(null);
      try {
        const { data } = await reviewsService.getProviderReviews(
          provider.id,
          reviewQueries,
        );
        if (isMounted) {
          setReviews(data);
        }
      } catch (error: any) {
        if (!isMounted) return;
        if (isMounted) {
          setError(error);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    getProviderReviews();
    return () => {
      isMounted = false;
    };
  }, [provider, searchParams]);

  // handle paginations
  const handleSelectPage = (page: number | null) => {
    if (!page) return;
    if (page > Number(reviews?.totalPages)) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));

    router.push(`${pathName}?${params}`);
  };
  const handleSelectPageSize = (pageSize: number | null) => {
    if (!pageSize) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("pageSize", String(pageSize));

    router.push(`${pathName}?${params}`);
  };
  const handleClickPreviousPage = () => {
    if (!reviews?.hasPreviousPage) return;
    const params = new URLSearchParams(searchParams.toString());
    const previuosPage = Math.max(Number(reviews.page) - 1, 0);
    params.set("page", String(previuosPage));

    router.push(`${pathName}?${params}`);
  };
  const handleClickNextPage = () => {
    if (!reviews?.hasNextPage) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(Number(reviews.page) + 1));

    router.push(`${pathName}?${params}`);
  };

  const format = useFormatter();

  const avatarSrc = resolveImage(
    provider.profileImageUrl,
    "/placeholder/provider.png",
  );

  const name = provider.legalFullName.trim();

  const hasReviews = provider.ratingCount > 0;

  return (
    <article className="w-full">
      {/* Header */}
      <header className="flex items-start gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-primary/5 ring-1 ring-inset ring-border/60">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt={provider.legalFullName}
              fill
              priority
              sizes="80px"
              className="object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="absolute inset-0 grid select-none place-items-center text-2xl font-bold uppercase text-primary/40"
            >
              {Array.from(name)[0] ?? "?"}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h2 className="line-clamp-2 break-words text-xl font-semibold capitalize leading-snug text-primary-text">
            {name}
          </h2>
          <span
            className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              provider.isAvailable
                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                : "bg-red-300 text-primary-text/80"
            }`}
          >
            {provider.isAvailable ? (
              <BadgeCheck size={20} />
            ) : (
              <CircleX size={20} />
            )}
            {provider.isAvailable ? "Available" : "Unavailable"}
          </span>
          <Link
            href={`/services/?Category=${provider.serviceCategoryId}`}
            className="mt-1 text-sm text-secondary-color block cursor-pointer hover:text-secondary-hover"
          >
            {provider.serviceCategoryName}
          </Link>
        </div>
      </header>

      {/* Stats */}
      <dl className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat
          label="years Experience"
          value={format.number(provider.yearsOfExperience)}
        />
        <Stat
          label="complete jobs"
          value={format.number(provider.completedJobsCount)}
        />
        <div className="flex flex-col-reverse gap-1">
          <dt className="text-sm text-primary-text/60">rating</dt>

          <div className="flex items-center gap-1 text-xl font-semibold text-primary-text">
            {hasReviews && (
              <Star size={17} className="fill-amber-400 text-amber-400" />
            )}
            {provider.ratingAverage}
          </div>
        </div>
        <Stat
          label="rating Count"
          value={format.number(provider.ratingCount, {})}
        />
      </dl>

      {/* About */}
      <section className="mt-7">
        <h3 className="text-base font-semibold text-primary-text">bio</h3>

        <p
          dir="auto"
          className="mt-2 whitespace-pre-line text-sm leading-relaxed text-primary-text/70"
        >
          {provider.bio?.trim() || "noBio"}
        </p>
      </section>

      <hr className="my-6 border-border" />

      {/* Services */}
      <section>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-primary-text">
            services offering
          </h3>
          <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            service Count {provider.offerings ? provider.offerings.length : 0}
          </span>
        </div>

        {provider.offerings.length > 0 ? (
          <div className="mt-4 space-y-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {provider.offerings.map((offering) => (
              <OfferingCard key={offering.id} offering={offering} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-primary-text/60">{t("noServices")}</p>
        )}
      </section>

      {/* comments */}
      <section className="w-full space-y-5" aria-labelledby="reviews-heading">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2
              id="reviews-heading"
              className="text-primary-text text-xl sm:text-2xl font-semibold"
            >
              Customer Reviews
            </h2>
            <p className="text-sm text-secondary-text">
              What customers say about this provider.
            </p>
          </div>

          {!loading && reviews && reviews.totalCount > 0 && (
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
              {reviews.totalCount} Reviews
            </span>
          )}
        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid grid-cols-1 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-border p-4 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <Skeleton className="size-11 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : reviews?.items?.length ? (
          <>
            {/* Review cards */}
            <div className="grid grid-cols-1 gap-4">
              {reviews.items.map((review) => (
                <CommentCard key={review.id} comment={review} />
              ))}
            </div>

            {/* Pagination */}

            {reviews.totalPages > 1 && (
              <div className=" my-2 flex  justify-center">
                <PaginationCard
                  name="Review"
                  page={reviews.page}
                  hasNextPage={reviews.hasNextPage}
                  hasPreviousPage={reviews.hasPreviousPage}
                  pageSize={reviews.pageSize}
                  totalPage={reviews.totalPages}
                  handleClickNextPage={handleClickNextPage}
                  handleClickPreviousPage={handleClickPreviousPage}
                  handleSelectPage={handleSelectPage}
                  handleSelectPageSize={handleSelectPageSize}
                />
              </div>
            )}
          </>
        ) : (
          /* Empty state */
          <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-muted/20 px-5 py-8 text-center">
            <Image
              src="/app/undraw_reviews.png"
              height={180}
              width={220}
              className="h-36 w-auto object-contain sm:h-44"
              alt="No customer reviews"
            />

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-primary-text">
                No reviews yet
              </h3>
              <p className="max-w-sm text-sm leading-6 text-secondary-text">
                This provider hasn't received any reviews yet. Customer feedback
                will appear here after completed services.
              </p>
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
