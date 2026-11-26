"use client";

import { Link } from "@/i18n/navigation";
import { ShieldAlert, ArrowLeft, House } from "lucide-react";
import { useTranslations } from "next-intl";

interface UnauthorizedProps {
  title?: string;
  description?: string;
  showHomeButton?: boolean;
}

const ForbiddenComponent = ({
  title,
  description,
  showHomeButton = true,
}: UnauthorizedProps) => {
  const t = useTranslations("Auth.forbidden");
  const displayTitle = title ?? t("title");
  const displayDesc = description ?? t("description");

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-12">
      <div className="w-full max-w-lg text-center">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent">
          <ShieldAlert size={42} className="text-primary-color" strokeWidth={1.6} />
        </div>

        {/* Content */}
        <div className="mb-8 space-y-3">
          <span className="text-sm font-bold uppercase tracking-widest text-primary-color">
            {t("errorCode")}
          </span>

          <h1 className="text-3xl font-bold text-primary-text sm:text-4xl">
            {displayTitle}
          </h1>

          <p className="mx-auto max-w-md text-base leading-7 text-secondary-text">
            {displayDesc}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          {showHomeButton && (
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-color px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary-hover"
            >
              <House size={18} />
              {t("goHome")}
            </Link>
          )}

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold text-primary-text transition hover:bg-muted"
          >
            <ArrowLeft size={18} />
            {t("goBack")}
          </button>
        </div>

        {/* Support */}
        <p className="mt-8 text-sm text-secondary-text">
          {t("needHelp")}{" "}
          <Link
            href="/contact"
            className="font-semibold text-primary-color hover:underline"
          >
            {t("contactSupport")}
          </Link>
        </p>
      </div>
    </main>
  );
};

export default ForbiddenComponent;
