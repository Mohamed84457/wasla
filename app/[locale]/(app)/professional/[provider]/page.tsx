import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import ProviderProfilePage from "./components/main";

interface IProviderProfile {
  params: Promise<{
    provider: string;
  }>;
}

async function ProviderContent({ params }: IProviderProfile) {
  const { provider } = await params;

  return <ProviderProfilePage provider={provider} />;
}

function ProviderFallback() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-22 w-2/5 gap-2">
        <Skeleton className="h-full w-1/3" />
        <div className="flex w-1/2 flex-col gap-2">
          <Skeleton className="h-1/3 w-full" />
          <Skeleton className="h-1/3 w-full" />
          <Skeleton className="h-1/3 w-full" />
        </div>
      </div>
      <Skeleton className="h-65 w-full" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    </div>
  );
}

export default function ProviderPage({ params }: IProviderProfile) {
  return (
    <div className="p-4">
      <Suspense fallback={<ProviderFallback />}>
        <ProviderContent params={params} />
      </Suspense>
    </div>
  );
}
