import { ShieldCheck } from "lucide-react";
import SecurityItem from "./securityItem";
// translator
import { useTranslations } from "next-intl";
export default function AdditionalSecurity() {
  // translator
  const t=useTranslations("Account.security.protection")
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h2 className="font-bold text-primary-text">{t("title")}</h2>
          <p className="mt-1 text-sm text-secondary-text">
            {t("description")}
             </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <SecurityItem
          title={t("firstTitle")}
          description={t("firstDescription")}
        />

        <SecurityItem
          title={t("secondTitle")}
          description={t("secondDescription")}
        />

        <SecurityItem
          title={t("thirdTitle")}
          description={t("thirdDescription")}
        />
      </div>
    </section>
  );
}
