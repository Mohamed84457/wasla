import { useRouter } from "@/i18n/navigation";
import { RefreshCw } from "lucide-react";

export default function ErrorComponent() {
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <div className="max-w-md space-y-4 text-center">
        <RefreshCw size={40} className="mx-auto text-primary" />

        <h2 className="text-2xl font-bold">Something Went Wrong</h2>

        <p className="text-sm text-gray-500">
          We couldn't load this service. Please try again.
        </p>

        <button
          onClick={() => router.refresh()}
          className="rounded-xl bg-primary px-6 py-3
              font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
