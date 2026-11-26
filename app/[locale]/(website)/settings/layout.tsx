import { ReactNode } from "react";

import SettingsNavigation from "./components/SettingsNavigation";
import SettingsHeader from "./components/SettingsHeader";
import { getTranslations } from "next-intl/server";

export default async function SettingsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getTranslations("Settings");

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SettingsHeader />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          {/* Settings Sidebar */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-4 shadow-sm">
            <h2 className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {t("menuHeader")}
            </h2>

            <SettingsNavigation />
          </aside>

          {/* Settings Content */}
          <section className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
            {children}
          </section>
        </div>
      </div>
    </main>
  );
}
