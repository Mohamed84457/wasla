
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Clock,
  Upload,
  CheckCircle2,
  AlertCircle,
  UserRound,
  Camera,
  IdCard,
  Power,
} from "lucide-react";

type VerificationStatus =
  | "NotSubmitted"
  | "Pending"
  | "Approved"
  | "Rejected";

export default function ProviderPage() {
  const [isAvailable, setIsAvailable] = useState(true);

  const [verificationStatus, setVerificationStatus] =
    useState<VerificationStatus>("NotSubmitted");

  const [images, setImages] = useState<{
    front: File | null;
    back: File | null;
    selfie: File | null;
  }>({
    front: null,
    back: null,
    selfie: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (
    key: keyof typeof images,
    file: File | undefined
  ) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      return;
    }

    setImages((prev) => ({
      ...prev,
      [key]: file,
    }));
  };

  const handleVerificationSubmit = async () => {
    if (!images.front || !images.back || !images.selfie) {
      alert("Please upload all three images.");
      return;
    }

    const formData = new FormData();

    formData.append("frontIdImage", images.front);
    formData.append("backIdImage", images.back);
    formData.append("selfieImage", images.selfie);

    try {
      setIsSubmitting(true);

      // TODO: Dispatch your verification thunk
      // await dispatch(submitProviderVerification(formData)).unwrap();

      console.log("Verification submitted", formData);

      // Update this after a successful API response.
      setVerificationStatus("Pending");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAvailabilityChange = () => {
    // TODO: Call your availability API first.
    setIsAvailable((prev) => !prev);
  };

  const statusConfig = {
    NotSubmitted: {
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
  };

  const status = statusConfig[verificationStatus];
  const StatusIcon = status.icon;

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-text">
          Provider Settings
        </h1>
        <p className="mt-2 text-sm text-secondary-text">
          Manage your professional verification and availability.
        </p>
      </div>

      {/* Availability */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
              <Power size={23} />
            </div>

            <div>
              <h2 className="font-bold text-primary-text">
                Availability
              </h2>
              <p className="mt-1 text-sm text-secondary-text">
                Control whether customers can send you new service requests.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isAvailable ? "bg-green-500" : "bg-gray-400"
                  }`}
                />
                <span className="text-sm font-medium text-primary-text">
                  {isAvailable ? "Currently Available" : "Currently Unavailable"}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={isAvailable}
            onClick={handleAvailabilityChange}
            className={`relative h-7 w-14 shrink-0 rounded-full transition-colors ${
              isAvailable ? "bg-primary-color" : "bg-gray-300 dark:bg-gray-700"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                isAvailable ? "left-8" : "left-1"
              }`}
            />
          </button>

        </div>

        <div className="mt-5 rounded-xl bg-accent p-4">
          <p className="text-sm text-secondary-text">
            {isAvailable
              ? "Customers can discover your services and send you new requests."
              : "You won't receive new service requests while unavailable."}
          </p>
        </div>
      </section>

      {/* Identity Verification */}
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

          <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}>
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

        {/* Image Uploads */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <ImageUpload
            title="Front of ID"
            description="Upload the front side"
            icon={<IdCard size={25} />}
            file={images.front}
            onChange={(file) => handleImageChange("front", file)}
            disabled={verificationStatus === "Pending" || verificationStatus === "Approved"}
          />

          <ImageUpload
            title="Back of ID"
            description="Upload the back side"
            icon={<IdCard size={25} />}
            file={images.back}
            onChange={(file) => handleImageChange("back", file)}
            disabled={verificationStatus === "Pending" || verificationStatus === "Approved"}
          />

          <ImageUpload
            title="Personal Selfie"
            description="Upload a clear selfie"
            icon={<Camera size={25} />}
            file={images.selfie}
            onChange={(file) => handleImageChange("selfie", file)}
            disabled={verificationStatus === "Pending" || verificationStatus === "Approved"}
          />
        </div>

        {/* Submit */}
        {verificationStatus !== "Pending" &&
          verificationStatus !== "Approved" && (
            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-secondary-text">
                Your documents will be reviewed by the Wasla team.
              </p>

              <button
                onClick={handleVerificationSubmit}
                disabled={
                  isSubmitting ||
                  !images.front ||
                  !images.back ||
                  !images.selfie
                }
                className="flex items-center justify-center gap-2 rounded-xl bg-primary-color px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Upload size={17} />
                {isSubmitting ? "Submitting..." : "Submit for Verification"}
              </button>
            </div>
          )}

        {verificationStatus === "Pending" && (
          <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
            Your identification documents have been submitted and are waiting for review.
          </div>
        )}

        {verificationStatus === "Approved" && (
          <div className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-700 dark:bg-green-950/30 dark:text-green-400">
            Your identity has been successfully verified.
          </div>
        )}

        {verificationStatus === "Rejected" && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-400">
            Your verification was rejected. Please upload clearer documents and try again.
          </div>
        )}
      </section>
    </div>
  );
}

/* Image Upload Component */

interface ImageUploadProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  file: File | null;
  onChange: (file: File | undefined) => void;
  disabled?: boolean;
}

function ImageUpload({
  title,
  description,
  icon,
  file,
  onChange,
  disabled,
}: ImageUploadProps) {
  const preview = file ? URL.createObjectURL(file) : null;

  return (
    <label className={`block ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}>
      <div className="mb-2">
        <h3 className="text-sm font-semibold text-primary-text">
          {title}
        </h3>
        <p className="text-xs text-secondary-text mt-1">
          {description}
        </p>
      </div>

      <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border bg-background transition hover:border-primary-color">
        {preview ? (
          <img
            src={preview}
            alt={title}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <>
            <div className="text-primary-color">{icon}</div>
            <span className="mt-3 text-xs font-medium text-secondary-text">
              Click to upload
            </span>
          </>
        )}
      </div>

      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        disabled={disabled}
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0])}
      />

      {file && (
        <div className="mt-2 flex items-center gap-2 text-xs text-green-600">
          <CheckCircle2 size={14} />
          Image selected
        </div>
      )}
    </label>
  );
}
