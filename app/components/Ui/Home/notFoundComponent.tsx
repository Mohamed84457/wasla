import { useRouter } from "@/i18n/navigation";
import { ArrowLeft, FileX, Home } from "lucide-react";

export default function NotFoundComponent() {
  const router = useRouter();
  return (
    <div className="flex min-h-[80vh] items-center justify-center p-4">
      <div
        className="w-full max-w-md rounded-2xl border
          bg-white p-8 text-center shadow-sm"
      >
        <div
          className="mx-auto mb-5 flex h-20 w-20
            items-center justify-center rounded-2xl bg-blue-50"
        >
          <FileX size={38} className="text-primary" />
        </div>

        <span
          className="mb-3 inline-block rounded-full
            bg-red-50 px-3 py-1 text-xs font-semibold text-red-600"
        >
          404 Error
        </span>

        <h2 className="text-2xl font-bold">Service Not Found</h2>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Sorry, we couldn't find the service you're looking for. It may have
          been removed or the link is incorrect.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => router.back()}
            className="flex flex-1 items-center justify-center
                gap-2 rounded-xl bg-primary px-5 py-3
                font-semibold text-white hover:opacity-90"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

          <button
            onClick={() => router.push("/")}
            className="flex flex-1 items-center justify-center
                gap-2 rounded-xl border px-5 py-3
                font-semibold hover:bg-gray-50"
          >
            <Home size={18} />
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
