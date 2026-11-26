import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";

const SettingsHeader = async () => {
  const t = await getTranslations("Settings");

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
          <Settings size={23} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-primary-text">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-secondary-text">
            {t("subtitle")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsHeader;
