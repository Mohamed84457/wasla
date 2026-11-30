"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAppSelector } from "../hooks/redux";
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: string[];
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();

  const { user, isInitialized, isInitializing, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  // No allowedRoles means any authenticated user can access.
  const hasRoleAccess =
    !allowedRoles?.length ||
    allowedRoles.some((role) => user?.roles?.includes(role));

  useEffect(() => {
    // Wait until authentication initialization finishes.
    if (!isInitialized || isInitializing) return;

    // Guest user.
    if (!user) {
      router.replace("/login");
      return;
    }

    // Authenticated, but does not have the required role.
    if (!hasRoleAccess) {
      router.replace("/forbidden");
    }
  }, [isInitialized, isInitializing, user, hasRoleAccess, router]);

  // Wait for authentication initialization.
  if (!isInitialized || isInitializing || isLoading) {
    return (
      <div className="flex h-screen items-center justify-center gap-3">
        <Skeleton className="h-[85%] w-full p-6 "/>
      </div>
    );
  }

  // Don't render protected content while redirecting.
  if (!user || !hasRoleAccess) {
    return null;
  }

  return <>{children}</>;
}
