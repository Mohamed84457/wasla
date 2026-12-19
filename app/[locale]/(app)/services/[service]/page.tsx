import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import ServicePageComponent from "./components/main";

interface IServicePage {
  params: Promise<{
    service: string;
  }>;
}

async function ServiceContent({ params }: IServicePage) {
  const { service } = await params;
  return <ServicePageComponent service={service} />;
}

function ServiceFallback() {
  return (
    <div className="mx-auto grid min-h-[70vh] w-full max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-4">
        <Skeleton className="h-80 w-full rounded-xl" />
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-5 w-1/4" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-5 w-2/3" />
      </div>
      <div>
        <Skeleton className="h-80 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function ServicePage({ params }: IServicePage) {
  return (
    <div>
      <Suspense fallback={<ServiceFallback />}>
        <ServiceContent params={params} />
      </Suspense>
    </div>
  );
}
