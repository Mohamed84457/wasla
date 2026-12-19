"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {  useLocale } from "next-intl";
import { offeringType } from "@/app/types/services";
import { resolveImage } from "@/app/utils/resolveImage";
import { formatPrice } from "@/app/utils/formatPrice";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";




function Icon({
  children,
  className = "size-5",
  fill = "none",
}: {
  children: ReactNode;
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

const overlayButton =
  "grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function OfferingCard({ offering }: { offering: offeringType }) {
 ;
  const anchorId = `offering-${offering.id}`;

  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const imageSrc = resolveImage(offering.imageUrl, "/placeholder/service.png");

  const description = offering.description?.trim() ?? "";
  const hasDetails = description.length > 0;

  const locale = useLocale();

  const price = formatPrice(offering.basePrice, locale);

  
  useEffect(
    () => () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
    },
    [],
  );

  async function handleShare() {
    const { origin, pathname, search } = window.location;
    const url = `${origin}${pathname}${search}#${anchorId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: offering.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Share sheet dismissed or clipboard blocked: nothing to do.
    }
  }

  function handleToggleSave() {
    // TODO: persist (API call / server action). This is UI-only for now.
    setSaved((prev) => !prev);
  }

  return (
    <article
      id={anchorId}
      className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      {/* Cover image + share / save */}
      <div className="relative aspect-video bg-primary/5">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 grid select-none place-items-center text-6xl font-bold uppercase text-primary/25"
          >
            {Array.from(offering.title.trim())[0] ?? "?"}
          </span>
        )}

        <div className="absolute end-3 top-3 flex items-center rounded-full bg-black/45 p-0.5 backdrop-blur-sm">
          <button
            type="button"
            onClick={handleShare}
            aria-label={"share"}
            className={overlayButton}
          >
            {copied ? (
              <Icon>
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </Icon>
            ) : (
              <Icon>
                <path d="M12 15V3" />
                <path d="m7 8 5-5 5 5" />
                <path d="M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
              </Icon>
            )}
          </button>
          <button
            type="button"
            onClick={handleToggleSave}
            aria-pressed={saved}
            aria-label={saved ? "unsave" : "save"}
            className={overlayButton}
          >
            <Icon fill={saved ? "currentColor" : "none"}>
              <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
            </Icon>
          </button>
        </div>

        {/* Announces "link copied" to screen readers */}
        <span role="status" className="sr-only">
          {copied ? "linkCopied" : ""}
        </span>
      </div>

      {/* Title, price, expandable description */}
      <div className={`relative px-4 pb-4 ${hasDetails ? "pt-7" : "pt-4"}`}>
        <h4
          dir="auto"
          className="text-balance text-base font-semibold leading-snug text-primary-text"
        >
          {offering.title}
        </h4>

        <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 my-2">
          {offering.title ? (
            <p className="text-sm text-primary-text/60">{offering.title}</p>
          ) : (
            <span />
          )}
          <p className="text-sm text-primary-text/60">
            Price
            <span className="font-semibold text-primary mx-2">{price}</span>
          </p>
        </div>

        

        <Link
          href={`/services/${offering.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0784cc]/10 px-4 py-4 text-sm font-semibold text-[#0784cc] transition-colors hover:bg-[#0784cc] hover:text-white"
        >
          View Details
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
