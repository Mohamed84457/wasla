import { ProviderType } from "@/app/types/provider";
import { Power } from "lucide-react";

interface Iavailablity {
  data: ProviderType;
  changingAvilability: boolean;
  handleAvailabilityChange: () => void;
}

export default function AvailabilityComponent({
  data,
  changingAvilability,
  handleAvailabilityChange,
}: Iavailablity) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
            <Power size={23} />
          </div>

          <div>
            <h2 className="font-bold text-primary-text">Availability</h2>
            <p className="mt-1 text-sm text-secondary-text">
              Control whether customers can send you new service requests.
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  data?.isAvailable ? "bg-green-500" : "bg-gray-400"
                }`}
              />
              <span className="text-sm font-medium text-primary-text">
                {data?.isAvailable
                  ? "Currently Available"
                  : "Currently Unavailable"}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          disabled={changingAvilability || data.status != "Approved"}
          aria-checked={data?.isAvailable}
          onClick={handleAvailabilityChange}
          className={`relative h-7 w-14 shrink-0 rounded-full transition-colors ${
            data?.isAvailable
              ? "bg-primary-color"
              : "bg-gray-300 dark:bg-gray-700"
          }`}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
              data?.isAvailable ? "left-8" : "left-1"
            }`}
          />
        </button>
      </div>

      <div className="mt-5 rounded-xl bg-accent p-4">
        <p className="text-sm text-secondary-text">
          {data?.isAvailable
            ? "Customers can discover your services and send you new requests."
            : "You won't receive new service requests while unavailable."}
        </p>
      </div>
    </section>
  );
}
