// icons
import { BadgeCheck } from "lucide-react";
import { ShieldLock } from "lucide-react";
// components
import FeatureDisplay from "@/app/components/Ui/auth/featureDisplay";
import PronsDisplay from "@/app/components/Ui/auth/pronsDisplay";
import TeaxialImage from "@/app/components/Ui/auth/textalImage";
import { useTranslations } from "next-intl";

const LoginPanel = () => {
  const t = useTranslations("Auth.loginPanel");

  return (
    <div className=" relative bg-gray min-h-full rounded-lg rounded-tl-none rounded-bl-none p-4 flex flex-col gap-1 ">
      {/* Trust badge */}
      <div className="flex justify-end items-center">
        <FeatureDisplay
          label={t("badge")}
          icon={<BadgeCheck className="text-primary-color" />}
        />
      </div>
      {/* Welcome heading */}
      <div>
        <h1 className="text-xl">
          {t("welcomeAgain")}
          <span className="text-primary-color text-2xl ml-1">
            {t("brand")}
          </span>{" "}
        </h1>
        <p className="text-sm text-secondary-text p-1 ">{t("description")}</p>
      </div>
      {/* main image */}
      <div className="flex items-center justify-center mt-5 ">
        <TeaxialImage
          image="/login.jpg"
          height={300}
          width={500}
          mainText={t("guaranteeMain")}
          secondryText={t("guaranteeSecondary")}
        />
      </div>
      {/* features */}
      <div className="flex gap-1 items-center mt-2 p-2">
        <PronsDisplay
          mainText={t("feature1Main")}
          secondaryText={t("feature1Secondary")}
          mainColor="text-warning-color"
        />
        <PronsDisplay
          mainText={t("feature2Main")}
          secondaryText={t("feature2Secondary")}
          mainColor="text-success-color"
        />
        <PronsDisplay
          mainText={t("feature3Main")}
          secondaryText={t("feature3Secondary")}
        />
      </div>
      {/* Security footer */}
      <div className="   bottom-1 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-xs text-secondary-text">{t("footerTagline")}</p>

        <div className="flex items-center gap-2">
          <ShieldLock className="text-success-color" size={17} strokeWidth={2.5} />
          <p className="text-xs text-secondary-text">{t("privacyMatters")}</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPanel;
