import { Check, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";

const CustomerLeftSide = () => {
  const t = useTranslations("Auth.register.customerLeftSide");

  return (
    <div className="relative hidden overflow-hidden bg-primary-color p-8 text-primary-foreground md:col-span-5 md:flex md:flex-col md:justify-between lg:p-10">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-secondary-color/15 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-foreground/20 bg-primary-foreground/10">
            <Wrench size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">{t("brand")}</h1>
            <p className="text-sm text-primary-foreground/70">{t("tagline")}</p>
          </div>
        </div>

        {/* Trust badge */}
        <div className="flex w-fit items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-3 py-2">
          <Check size={15} className="text-secondary-hover" />
          <span className="text-xs font-medium text-primary-foreground/90">
            {t("badge")}
          </span>
        </div>

        {/* Main content */}
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
            {t("headline")}
            <span className="text-secondary">{t("headlineHighlight")}</span>
          </h2>

          <p className="max-w-md text-sm leading-7 text-primary-foreground/75 lg:text-base">
            {t("description")}
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
              <Check size={19} className="text-secondary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                {t("feature1Title")}
              </h3>
              <p className="mt-1 text-xs leading-5 text-primary-foreground/65">
                {t("feature1Desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
              <Check size={19} className="text-secondary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                {t("feature2Title")}
              </h3>
              <p className="mt-1 text-xs leading-5 text-primary-foreground/65">
                {t("feature2Desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
              <Check size={19} className="text-secondary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">{t("feature3Title")}</h3>
              <p className="mt-1 text-xs leading-5 text-primary-foreground/65">
                {t("feature3Desc")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-10 border-t border-primary-foreground/15 pt-5">
        <p className="text-xs text-primary-foreground/60">
          {t("footer")}
        </p>
      </div>
    </div>
  );
};
export default CustomerLeftSide;
