"use client";
import { Link } from "@/i18n/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

interface LegalSection {
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  icon?: ReactNode;
  sections: LegalSection[];
}

export default function LegalPageLayout({
  title,
  subtitle,
  icon,
  sections,
}: LegalPageLayoutProps) {
  const t = useTranslations("Legal");
  const [nowYear, setNowYear] = useState<null | number>();
  useEffect(() => {
    setNowYear(new Date().getFullYear());
  }, []);
  return (
    <main className="min-h-screen bg-background px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Back to home */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-secondary-text transition hover:text-primary-color"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("backToWasla")}
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary-color">
            {icon || <ShieldCheck className="h-7 w-7" />}
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary-color">
            {t("category")}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-primary-text sm:text-4xl">
            {title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-secondary-text">
            {subtitle}
          </p>

          <p className="mt-4 text-xs text-muted-foreground">
            {t("lastUpdated")}
          </p>
        </header>

        {/* Legal content */}
        <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="space-y-9">
            {sections.map((section, index) => (
              <section key={section.title}>
                <h2 className="mb-3 text-lg font-bold text-primary-text">
                  {index + 1}. {section.title}
                </h2>

                <div className="space-y-3 text-sm leading-7 text-secondary-text">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          {/* Contact */}
          <div className="mt-12 rounded-xl border border-primary-color/20 bg-accent p-5">
            <h2 className="font-semibold text-primary-text">{t("needHelp")}</h2>

            <p className="mt-2 text-sm leading-6 text-secondary-text">
              {t("contactPrompt")}{" "}
              <strong className="text-primary-color">
                support@wasla.com
              </strong>
              .
            </p>
          </div>

          {/* Other legal pages */}
          <div className="mt-8 flex flex-wrap gap-5 border-t border-border pt-6 text-sm font-medium">
            <Link
              href="/terms"
              className="text-secondary-text transition hover:text-primary-color"
            >
              {t("termsTitle")}
            </Link>

            <Link
              href="/privacy"
              className="text-secondary-text transition hover:text-primary-color"
            >
              {t("privacyTitle")}
            </Link>
          </div>
        </article>

        {/* Footer */}
        <footer className="py-8 text-center text-xs text-muted-foreground">
          © {nowYear} Wasla. {t("allRightsReserved")}
        </footer>
      </div>
    </main>
  );
}
