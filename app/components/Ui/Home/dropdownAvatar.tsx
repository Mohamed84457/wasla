"use client";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { logoutUser } from "@/app/features/auth/auththunks";
import { Link } from "@/i18n/navigation";

import { BadgeCheckIcon, LogOutIcon, Settings } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslations } from "next-intl";

export function DropdownMenuAvatar() {
  // translator
  const t = useTranslations("Navbar");
  // user
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  // logout
  const handleLogout = () => {
    dispatch(logoutUser());
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full  cursor-pointer "
          >
            <Avatar>
              <AvatarImage
                src={user?.profileImageUrl ? user?.profileImageUrl : ""}
                alt={user?.fullName}
              />
              <AvatarFallback>{user?.fullName[0]}</AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <Link href={"/account"}>
            <DropdownMenuItem>
              <BadgeCheckIcon />
              {t("account")}
            </DropdownMenuItem>
          </Link>
          <Link href={"/settings/general"}>
            <DropdownMenuItem>
              <Settings />
              {t("settings")}
            </DropdownMenuItem>
          </Link>
          {/* <DropdownMenuItem>
            <BellIcon />
            Notifications
          </DropdownMenuItem> */}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-error-color">
          <LogOutIcon className="text-error-color" />
          {t("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
