import { ProviderType } from "@/app/types/provider";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Clock,
  IdCard,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useState } from "react";
// components
import ImageUpload from "./imageUpload";
// store
import { submitVerifiedProvider } from "@/app/features/prodiverProfile/providerProfileThunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// utils
import showToast from "@/app/utils/showToast";

export default function IdentityVerification() {
  // store
  const dispatch = useAppDispatch();
  const { data, submitingVerifiedProvider, errorVerifiedProvider } =
    useAppSelector((state) => state.providerProfile);
  const [images, setImages] = useState<{
    IdentityFrontImage: File | null;
    IdentityBackImage: File | null;
    FaceImage: File | null;
  }>({
    IdentityFrontImage: null,
    IdentityBackImage: null,
    FaceImage: null,
  });

  const handleImageChange = (
    key: keyof typeof images,
    file: File | undefined,
  ) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast({
        title: "select photos",
        description: "Please select a valid image.",
        type: "error",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast({
        title: "select photos",
        description: "Image size must be less than 5MB.",
        type: "error",
      });
      return;
    }

    setImages((prev) => ({
      ...prev,
      [key]: file,
    }));
  };

  const handleVerificationSubmit = async () => {
    if (
      !images.IdentityFrontImage ||
      !images.IdentityBackImage ||
      !images.FaceImage
    ) {
      showToast({
        title: "select photos",
        description: "Please upload all three images.",
        type: "error",
      });
      return;
    }

    const formData = new FormData();

    formData.append("IdentityFrontImage", images.IdentityFrontImage);
    formData.append("IdentityBackImage", images.IdentityBackImage);
    formData.append("FaceImage", images.FaceImage);

    try {
      await dispatch(submitVerifiedProvider(formData)).unwrap();

      setImages({
        IdentityFrontImage: null,
        IdentityBackImage: null,
        FaceImage: null,
      });
    } catch (error) {
      showToast({
        title: "verified profile",
        description: errorVerifiedProvider ?? "Faild to send verification ",
        type: "error",
      });
      console.error(error);
    }
  };

  const statusConfig = {
    Incomplete: {
      label: "Not submitted",
      color: "text-gray-500 bg-gray-100 dark:bg-gray-800",
      icon: AlertCircle,
    },
    Pending: {
      label: "Under review",
      color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
      icon: Clock,
    },
    Approved: {
      label: "Verified",
      color: "text-green-600 bg-green-50 dark:bg-green-950/40",
      icon: CheckCircle2,
    },
    Rejected: {
      label: "Rejected",
      color: "text-red-600 bg-red-50 dark:bg-red-950/40",
      icon: AlertCircle,
    },
    Suspended: {
      label: "Rejected",
      color: "text-red-600 bg-red-50 dark:bg-red-950/40",
      icon: AlertCircle,
    },
  };
  if (!data) return null;
  
  const status = statusConfig[data?.status] ?? statusConfig.Incomplete;
  const StatusIcon = status.icon;
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      {/* Verification Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h2 className="font-bold text-primary-text">
              Identity Verification
            </h2>
            <p className="mt-1 text-sm text-secondary-text">
              Verify your identity to build trust with Wasla customers.
            </p>
          </div>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}
        >
          <StatusIcon size={15} />
          {status.label}
        </span>
      </div>

      {/* Instructions */}
      <div className="mt-6 rounded-xl border border-border bg-background p-4">
        <h3 className="font-semibold text-primary-text text-sm">
          Required documents
        </h3>

        <ul className="mt-3 space-y-2 text-sm text-secondary-text">
          <li>• Clear image of the front of your national ID.</li>
          <li>• Clear image of the back of your national ID.</li>
          <li>• A selfie showing your face clearly.</li>
        </ul>

        <p className="mt-3 text-xs text-secondary-text">
          Supported formats: JPG, PNG and WEBP. Maximum size: 5MB per image.
        </p>
      </div>

      {data.status === "Pending" && (
        <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
          Your identification documents have been submitted and are waiting for
          review.
        </div>
      )}

      {/* Image Uploads */}
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <ImageUpload
          title="Front of ID"
          description="Upload the front side"
          icon={<IdCard size={25} />}
          file={images.IdentityFrontImage}
          onChange={(file) => handleImageChange("IdentityFrontImage", file)}
          disabled={data.status === "Pending"}
        />

        <ImageUpload
          title="Back of ID"
          description="Upload the back side"
          icon={<IdCard size={25} />}
          file={images.IdentityBackImage}
          onChange={(file) => handleImageChange("IdentityBackImage", file)}
          disabled={data.status === "Pending"}
        />

        <ImageUpload
          title="Personal Selfie"
          description="Upload a clear selfie"
          icon={<Camera size={25} />}
          file={images.FaceImage}
          onChange={(file) => handleImageChange("FaceImage", file)}
          disabled={data.status === "Pending"}
        />
      </div>

      {/* Submit */}
      {data.status !== "Pending" && (
        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-secondary-text">
            Your documents will be reviewed by the Wasla team.
          </p>

          <button
            onClick={handleVerificationSubmit}
            disabled={
              submitingVerifiedProvider ||
              !images.IdentityFrontImage ||
              !images.IdentityBackImage ||
              !images.FaceImage
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-primary-color px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Upload size={17} />
            {submitingVerifiedProvider
              ? "Submitting..."
              : "Submit for Verification"}
          </button>
        </div>
      )}

      {data.status === "Rejected" && (
        <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-400">
          Your verification was rejected. Please upload clearer documents and
          try again.
        </div>
      )}
    </section>
  );
}
