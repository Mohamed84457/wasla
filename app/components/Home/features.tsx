
import {
  Search,
  Handshake,
  ClipboardCheck,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Discover Services",
    description:
      "Explore different services and find professionals who match your needs.",
    color: "bg-blue-100 text-[#0784cc]",
  },
  {
    icon: Handshake,
    title: "Flexible Offers",
    description:
      "Review service prices, submit offers, and negotiate with professionals.",
    color: "bg-teal-100 text-[#14b8a6]",
  },
  {
    icon: ClipboardCheck,
    title: "Easy Service Requests",
    description:
      "Choose the service you need and manage your requests conveniently.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: MapPin,
    title: "Report Damage",
    description:
      "Share damage reports with photos and location information.",
    color: "bg-orange-100 text-orange-500",
  },
];

const FeaturesSection = () => {
  return (
    <section id="services" className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold text-[#0784cc]">
            WHY CHOOSE US
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
            Everything You Need in One Place
          </h2>

          <p className="mt-4 leading-7 text-[#64748b]">
            A convenient platform that connects people with
            professionals and makes service requests easier.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-100 bg-white p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#111827]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748b]">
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
