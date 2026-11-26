
import {
  Search,
  Handshake,
  ClipboardCheck,
  MapPin,
} from "lucide-react";
import { useTranslations } from "next-intl";

const FeaturesSection = () => {
  const t = useTranslations("HomePage.features-section");

  const features = [
    {
      icon: Search,
      title: t("discoverServicesTitle"),
      description: t("discoverServicesDesc"),
      color: "bg-accent text-primary-color",
    },
    {
      icon: Handshake,
      title: t("flexibleOffersTitle"),
      description: t("flexibleOffersDesc"),
      color: "bg-secondary text-secondary-color",
    },
    {
      icon: ClipboardCheck,
      title: t("easyRequestsTitle"),
      description: t("easyRequestsDesc"),
      color: "bg-chart-4/15 text-chart-4",
    },
    {
      icon: MapPin,
      title: t("reportDamageTitle"),
      description: t("reportDamageDesc"),
      color: "bg-accent-color/15 text-accent-color",
    },
  ];

  return (
    <section id="services" className="bg-surface px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold text-primary-color">
            {t("tagline")}
          </span>

          <h2 className="mt-3 text-3xl font-bold text-primary-text sm:text-4xl">
            {t("title")}
          </h2>

          <p className="mt-4 leading-7 text-secondary-text">
            {t("description")}
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border bg-card p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-primary-color/30 hover:shadow-xl hover:shadow-primary-color/10"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-primary-text">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-secondary-text">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
