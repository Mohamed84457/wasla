import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Palette,
  Smartphone,
  Users,
  Target,
  Lightbulb,
  Handshake,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

interface TeamMember {
  name: string;
  role: string;
  featured?: boolean;
}

interface TeamGroup {
  titleKey: "backendTitle" | "designTitle" | "frontendTitle" | "mobileTitle" | "aiTitle";
  descKey: "backendDesc" | "designDesc" | "frontendDesc" | "mobileDesc" | "aiDesc";
  icon: typeof Code2;
  members: TeamMember[];
}

const teamGroups: TeamGroup[] = [
  {
    titleKey: "backendTitle",
    descKey: "backendDesc",
    icon: Code2,
    members: [
      { name: "Mostafa Yaser", role: ".NET Backend Developer" },
      { name: "Samy Aymen", role: ".NET Backend Developer" },
    ],
  },
  {
    titleKey: "designTitle",
    descKey: "designDesc",
    icon: Palette,
    members: [
      { name: "Shahd Alsawy", role: "UI/UX Designer" },
      { name: "Hager Ali", role: "UI/UX Designer" },
    ],
  },
  {
    titleKey: "frontendTitle",
    descKey: "frontendDesc",
    icon: Code2,
    members: [
      {
        name: "Mohamed Eldamaty",
        role: "Frontend Developer",
        featured: true,
      },
      { name: "Esraa Fawzy", role: "Frontend Developer" },
    ],
  },
  {
    titleKey: "mobileTitle",
    descKey: "mobileDesc",
    icon: Smartphone,
    members: [
      { name: "Kareem Arafat", role: "Flutter Developer" },
      { name: "Zeyad Abdrabo", role: "Flutter Developer" },
      { name: "Omar Elatar", role: "Flutter Developer" },
    ],
  },
  {
    titleKey: "aiTitle",
    descKey: "aiDesc",
    icon: BrainCircuit,
    members: [{ name: "Fares Amer", role: "AI Developer" }],
  },
];

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default async function AboutPage() {
  const t = await getTranslations("AboutPage");

  const values = [
    {
      icon: Target,
      title: t("values.missionTitle"),
      description: t("values.missionDesc"),
    },
    {
      icon: Lightbulb,
      title: t("values.visionTitle"),
      description: t("values.visionDesc"),
    },
    {
      icon: Handshake,
      title: t("values.approachTitle"),
      description: t("values.approachDesc"),
    },
  ];

  const heroBadges = [
    {
      icon: Code2,
      title: t("hero.development"),
      color: "bg-accent text-primary-color",
    },
    {
      icon: Palette,
      title: t("hero.creativeDesign"),
      color: "bg-chart-4/15 text-chart-4",
    },
    {
      icon: Smartphone,
      title: t("hero.mobileApps"),
      color: "bg-secondary text-secondary-color",
    },
    {
      icon: BrainCircuit,
      title: t("hero.aiSolutions"),
      color: "bg-accent-color/15 text-accent-color",
    },
  ];

  const whoWeArePoints = [
    t("whoWeAre.point1"),
    t("whoWeAre.point2"),
    t("whoWeAre.point3"),
    t("whoWeAre.point4"),
  ];

  return (
    <main className="min-h-screen bg-surface">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-accent via-surface to-secondary"
        id="overview"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-color/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-secondary-color/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-primary-color">
              <Sparkles size={16} />
              {t("hero.tagline")}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-primary-text sm:text-5xl lg:text-6xl">
              {t("hero.title")}
              <span className="block text-primary-color">
                {t("hero.titleHighlight")}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-secondary-text sm:text-lg">
              {t("hero.description")}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-color px-7 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary-color/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                {t("hero.returnHome")}
                <ArrowRight size={19} />
              </Link>

              <Link
                href="#our-team"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-7 py-4 font-semibold text-primary-text transition hover:border-primary-color hover:text-primary-color"
              >
                {t("hero.meetOurTeam")}
                <Users size={19} />
              </Link>
            </div>
          </div>

          {/* Team Illustration */}
          <div className="relative mx-auto flex min-h-[350px] w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-primary-color/15 blur-3xl" />

            <div className="relative w-full rounded-[2rem] border border-border bg-surface/80 p-8 shadow-2xl shadow-primary-color/10 backdrop-blur">
              <div className="grid grid-cols-2 gap-4">
                {heroBadges.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border bg-card p-6 text-center"
                    >
                      <div
                        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                      >
                        <Icon size={27} />
                      </div>
                      <p className="mt-4 text-sm font-bold text-primary-text">
                        {item.title}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-primary-color p-5 text-primary-foreground">
                <div className="flex items-center gap-3">
                  <Users size={28} />
                  <div>
                    <p className="font-bold">{t("hero.oneTeamTitle")}</p>
                    <p className="text-sm text-primary-foreground/80">
                      {t("hero.oneTeamSubtitle")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Platform */}
      <section className="px-5 py-20 lg:px-8" id="who-we-are">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-semibold text-primary-color">
              {t("whoWeAre.tagline")}
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-primary-text sm:text-4xl">
              {t("whoWeAre.title")}
            </h2>

            <p className="mt-6 leading-8 text-secondary-text">
              {t("whoWeAre.paragraph1")}
            </p>

            <p className="mt-4 leading-8 text-secondary-text">
              {t("whoWeAre.paragraph2")}
            </p>

            <div className="mt-7 space-y-4">
              {whoWeArePoints.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-secondary-color"
                  />
                  <p className="text-sm font-medium text-primary-text">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission / Vision / Approach */}
          <div className="space-y-5">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
                    <Icon size={27} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-primary-text">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-secondary-text">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mohamed's Highlight */}
      <section
        className="overflow-hidden bg-accent px-5 py-20 lg:px-8"
        id="featured-developer"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-card shadow-xl shadow-primary-color/10 lg:grid-cols-5">
            <div className="relative flex min-h-[300px] items-center justify-center bg-gradient-to-br from-primary-color to-primary-hover p-10 lg:col-span-2 lg:min-h-[400px]">
              <div className="absolute h-64 w-64 rounded-full border border-primary-foreground/20" />
              <div className="absolute h-48 w-48 rounded-full border border-primary-foreground/20" />

              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-4 border-primary-foreground/30 bg-primary-foreground/15 text-5xl font-bold text-primary-foreground shadow-2xl backdrop-blur">
                ME
              </div>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-surface px-5 py-2 text-sm font-bold text-primary-color">
                {t("featuredDeveloper.badge")}
              </div>
            </div>

            <div className="p-7 sm:p-10 lg:col-span-3 lg:p-14">
              <span className="font-semibold text-primary-color">
                {t("featuredDeveloper.tagline")}
              </span>

              <h2 className="mt-4 text-3xl font-bold text-primary-text">
                {t("featuredDeveloper.name")}
              </h2>

              <p className="mt-2 font-semibold text-primary-color">
                {t("featuredDeveloper.role")}
              </p>

              <p className="mt-6 leading-8 text-secondary-text">
                {t("featuredDeveloper.paragraph1")}
              </p>

              <p className="mt-4 leading-8 text-secondary-text">
                {t("featuredDeveloper.paragraph2")}
              </p>

              <p className="mt-4 leading-8 text-secondary-text">
                {t("featuredDeveloper.paragraph3")}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "REST APIs",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-primary-color"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <a
                  href="https://github.com/Mohamed84457"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mohamed's GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-primary-text transition hover:border-primary-color hover:bg-accent hover:text-primary-color"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </g>
                  </svg>
                </a>

                <a
                  href="https://linkedin.com/in/mohamed-eldamaty"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mohamed's LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-primary-text transition hover:border-primary-color hover:bg-accent hover:text-primary-color"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section id="our-team" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-semibold text-primary-color">
              {t("team.tagline")}
            </span>

            <h2 className="mt-3 text-3xl font-bold text-primary-text sm:text-4xl">
              {t("team.title")}
            </h2>

            <p className="mt-4 leading-7 text-secondary-text">
              {t("team.description")}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-primary-color">
              <Users size={18} />
              {t("team.stats")}
            </div>
          </div>

          <div className="space-y-14">
            {teamGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div key={group.titleKey}>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary-color">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-primary-text">
                        {t(`team.${group.titleKey}`)}
                      </h3>
                      <p className="mt-1 text-sm text-secondary-text">
                        {t(`team.${group.descKey}`)}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {group.members.map((member) => (
                      <div
                        key={member.name}
                        className={`rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                          member.featured
                            ? "border-primary-color bg-accent/70 shadow-md shadow-primary-color/10"
                            : "border-border bg-card hover:border-primary-color/40"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${
                              member.featured
                                ? "bg-primary-color text-primary-foreground"
                                : "bg-muted text-primary-color"
                            }`}
                          >
                            {getInitials(member.name)}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-primary-text">
                                {member.name}
                              </h4>

                              {member.featured && (
                                <span className="rounded-full bg-accent px-2 py-1 text-[10px] font-bold text-primary-color">
                                  {t("team.featured")}
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-sm text-secondary-text">
                              {member.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-primary-color to-primary-hover px-7 py-14 text-center text-primary-foreground sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            {t("cta.title")}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-primary-foreground/85">
            {t("cta.description")}
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-surface px-8 py-4 font-bold text-primary-color transition hover:-translate-y-1 hover:bg-accent"
          >
            {t("cta.button")}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
