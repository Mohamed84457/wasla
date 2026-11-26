
"use client";

import {
  BriefcaseBusiness,
  User,
  UserRound,
} from "lucide-react";

import { useAppSelector } from "@/app/hooks/redux";
import { usePathname, Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const dashboardConfig = [
  {
    role: "Citizen",
    href: "/customer",
    label: "myDashboard",
    icon: UserRound,
  },
  {
    role: "Provider",
    href: "/provider",
    label: "myProviderDashboard",
    icon: BriefcaseBusiness,
  },
  {
    role: "Admin",
    href: "/admin",
    label: "adminDashboard",
    icon: BriefcaseBusiness,
  },
] as const;

export function NavbarProfile() {
  const pathname = usePathname();
  const t = useTranslations("Navbar");

  const { user } = useAppSelector((state) => state.auth);

  const roles = user?.roles ?? [];

  const dashboards = dashboardConfig.filter((dashboard) =>
    roles.includes(dashboard.role)
  );

  if (!user || dashboards.length === 0) return null;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const getLinkClass = (href: string) =>
    `flex items-center gap-2 rounded-lg border px-3 py-2 font-semibold transition-colors ${
      isActive(href)
        ? "border-primary-color bg-primary-color/10 text-primary-color"
        : "border-primary-color/50 text-primary-color hover:bg-accent"
    }`;

  return (
    <div className="flex items-center gap-2 shrink-0">
      {/* Desktop */}
      <div className="hidden items-center gap-2 lg:flex">
        {dashboards.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={getLinkClass(href)}>
            <Icon size={18} />
            <span>{t(label)}</span>
          </Link>
        ))}
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer rounded-full"
                aria-label="Open profile dashboard menu"
              >
                <Avatar>
                  <AvatarImage
                    src={user.profileImageUrl ?? undefined}
                    alt="Profile"
                  />
                  <AvatarFallback>
                    <User size={18} />
                  </AvatarFallback>
                </Avatar>
              </Button>
            }
          />

          <DropdownMenuContent align="end" className="min-w-52">
            <DropdownMenuGroup>
              {dashboards.map(({ href, label, icon: Icon }) => (
                <DropdownMenuItem
                  key={href}
                  render={<Link href={href} />}
                  className={
                    isActive(href)
                      ? "bg-accent text-primary-color"
                      : "cursor-pointer"
                  }
                >
                  <Icon size={18} />
                  <span>{t(label)}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
