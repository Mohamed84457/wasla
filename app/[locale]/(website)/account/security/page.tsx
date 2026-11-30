import { ShieldCheck } from "lucide-react";
// translator
import { useTranslations } from "next-intl";

import ChangePasswordForm from "./components/changePasswordForm";
import AdditionalSecurity from "./components/additionalSecurity";

export default function SecurityPage() {
  // translator
  const t = useTranslations("Account.security");
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-text">{t("title")}</h1>
        <p className="mt-2 text-sm text-secondary-text">{t("description")} </p>
      </div>

      {/* Security Overview */}
      <div className="flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50 p-5 dark:border-green-900 dark:bg-green-950/20">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-green-900/40">
          <ShieldCheck size={25} />
        </div>

        <div>
          <h2 className="font-semibold text-green-800 dark:text-green-400">
            {t("tooltip.title")}
          </h2>
          <p className="mt-1 text-sm leading-6 text-green-700 dark:text-green-500">
           
            {t("tooltip.description")}
          </p>
        </div>
      </div>

      <ChangePasswordForm />

      {/* Additional Security */}
      <AdditionalSecurity />
    </div>
  );
}
