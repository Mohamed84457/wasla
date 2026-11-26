import { Link } from "@/i18n/navigation";
import { BriefcaseBusiness, Check } from "lucide-react";
import { useTranslations } from "next-intl";

const ProviderLeftSide = () => {
  const t = useTranslations("Auth.register.providerLeftSide");

  return (
    <div className="relative hidden overflow-hidden bg-gradient-to-br from-secondary-hover via-secondary-color to-primary-color p-6 text-primary-foreground md:col-span-5 md:flex md:flex-col md:justify-between lg:p-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-primary-color/20 blur-3xl" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col gap-7">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary-foreground/20 bg-primary-foreground/15 shadow-sm">
            <BriefcaseBusiness size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">{t("brand")}</h1>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground/85">
              {t("tagline")}
            </p>
          </div>
        </div>

        {/* Badge */}
        <div className="flex w-fit items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/15 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-color" />
          <span className="text-xs font-semibold text-primary-foreground/95">
            {t("badge")}
          </span>
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight lg:text-4xl">
            {t("headline")}
          </h2>

          <p className="text-sm leading-6 text-primary-foreground/90 lg:text-base">
            {t("description")}
          </p>
        </div>

        {/* Benefits card */}
        <div className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 shadow-sm backdrop-blur-sm">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <span>🏆</span>
            {t("whyChooseTitle")}
          </h3>

          <div className="flex flex-col gap-2.5 text-xs leading-5 text-primary-foreground/90 sm:text-sm">
            <div className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-secondary" />
              <span>{t("benefit1")}</span>
            </div>

            <div className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-secondary" />
              <span>{t("benefit2")}</span>
            </div>

            <div className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-secondary" />
              <span>{t("benefit3")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-10 flex items-center justify-between gap-3 border-t border-primary-foreground/20 pt-4">
        <p className="text-xs text-primary-foreground/90">{t("hiringPrompt")}</p>

        <Link
          href="/register"
          className="shrink-0 text-xs font-bold text-primary-foreground underline underline-offset-4 transition hover:text-secondary"
        >
          {t("switchToCustomer")}
        </Link>
      </div>
    </div>
  );
};

export default ProviderLeftSide;
