"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAppSelector } from "@/app/hooks/redux";

const AccountProfileCard = () => {
  const { user } = useAppSelector((state) => state.auth);

  const fullName = user?.fullName || "User";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word: string) => word[0])
    .join("")
    .toUpperCase();

  const roles: string[] = user?.roles ?? [];

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center">
      <Avatar className="h-16 w-16 border-3 border-chart-2 ">
        <AvatarImage src={user?.profileImageUrl || ""} alt={fullName} />
        <AvatarFallback className="bg-accent text-lg font-bold text-primary-color">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-bold text-primary-text">{fullName}</h2>

        <p className="mt-1 text-sm text-secondary-text">{user?.email}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {roles.map((role: string) => (
            <Badge
              key={role}
              variant="secondary"
              className="bg-accent text-primary-color"
            >
              {role}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccountProfileCard;
