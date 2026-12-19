"use client";

import ImageUpload from "@/app/[locale]/(website)/account/provider/config/components/imageUpload";
import categoryService from "@/app/services/category.service";
import servicesService from "@/app/services/services.service";
import { VistorCategory } from "@/app/types/category";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "@/i18n/navigation";
import { ArrowLeft, ChartColumnBig, Save } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

export default function AddServicePage() {
  const router = useRouter();
  const [categories, setCategories] = useState<VistorCategory[] | null>(null);
  const [loading, setLoading] = useState(false);

  const [loadingSubmit, setLoadingSubmit] = useState(false);

  const [categoryId, setCategoryId] = useState<string>("");
  const [categoryIdError, setCategoryIdError] = useState<string | null>(null);
  const [name, setName] = useState<string>("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [description, setDescription] = useState<string>("");
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [basePrice, setBasePrice] = useState<string>("");
  const [basePriceError, setBasePriceError] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  useEffect(() => {
    let isMount = true;

    const getCategories = async () => {
      setLoading(true);

      try {
        const { data } = await categoryService.getAllCategories();

        if (isMount) {
          setCategories(data);
        }
      } catch (error: any) {
      } finally {
        setLoading(false);
      }
    };

    getCategories();

    return () => {
      isMount = false;
    };
  }, []);

  const handleImageChange = (file: File | undefined) => {
    if (!file) return;

    setImageError(null);

    if (!file.type.startsWith("image/")) {
      showToast({
        title: "Invalid image",
        description: "Please select a valid image.",
        type: "error",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast({
        title: "Image too large",
        description: "Maximum image size is 5 MB.",
        type: "error",
      });
      return;
    }

    setImage(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Reset errors
    setCategoryIdError(null);
    setNameError(null);
    setDescriptionError(null);
    setBasePriceError(null);
    setImageError(null);

    let isValid = true;

    if (!categoryId) {
      setCategoryIdError("Please select a category.");
      isValid = false;
    }
    if (!name.trim()) {
      setNameError("Service name is required.");
      isValid = false;
    }
    if (!description.trim()) {
      setDescriptionError("Description is required.");
      isValid = false;
    }
    if (!basePrice.trim()) {
      setBasePriceError("Base price is required.");
      isValid = false;
    } else if (!Number.isFinite(Number(basePrice)) || Number(basePrice) <= 0) {
      setBasePriceError("Please enter a valid price greater than zero.");
      isValid = false;
    }
    if (!image) {
      setImageError("Please upload a service image.");
      isValid = false;
    }
    if (!image || !isValid) return;

    try {
      setLoadingSubmit(true);
      const formData = new FormData();

      formData.append("ServiceCategoryId", categoryId.trim());
      formData.append("Title", name.trim());
      formData.append("Description", description.trim());
      formData.append("Image", image);
      formData.append("BasePrice", basePrice);

      await servicesService.addService(formData);
      showToast({
        title: "service page",
        description: "service make sucessfully",
        type: "success",
      });
      setCategoryId("");
      setName("");
      setDescription("");
      setBasePrice("");
      setImage(null);
      setTimeout(() => {
        router.push("/provider/services");
      }, 500);
    } catch (error: any) {
      const err = getErrorMessage(error);
      showToast({
        title: "service page",
        description: err ?? "Falid make service",
        type: "error",
      });
    } finally {
      setLoadingSubmit(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0784cc] focus:ring-4 focus:ring-[#0784cc]/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600";

  const labelClassName =
    "text-sm font-semibold text-slate-700 dark:text-slate-200";

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border my-2 p-2 transition hover:bg-secondary"
          aria-label="Go back"
        >
          <ArrowLeft size={20} />
        </button>
        {/* Header */}
        <header className="mb-8 space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Add Service
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 sm:text-base">
            Create a new service and provide its details.
          </p>

          <div className="mt-4 h-1 w-16 rounded-full bg-[#0784cc]" />
        </header>

        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              Service Information
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Enter the basic information about your service.
            </p>
          </div>

          <form className="space-y-7 p-5 sm:p-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Category */}
              <div className="space-y-2">
                <label className={labelClassName}>Category</label>
                {loading ? (
                  <Skeleton className="h-12" />
                ) : (
                  <select
                    value={categoryId}
                    onChange={(e) => {
                      setCategoryIdError(null);
                      setCategoryId(e.target.value);
                    }}
                    className={`${inputClassName} cursor-pointer`}
                  >
                    <option value="" disabled>
                      on select
                    </option>

                    {categories?.map((c) => (
                      <option value={c.id}>{c.name}</option>
                    ))}
                  </select>
                )}

                {categoryIdError && (
                  <p className="text-xs font-medium text-error-color">
                    {categoryIdError}
                  </p>
                )}
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label className={labelClassName}>Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setNameError(null);
                    setName(e.target.value);
                  }}
                  className={inputClassName}
                />
                {nameError && (
                  <p className="text-xs font-medium text-error-color">
                    {nameError}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2 sm:col-span-2">
                <label className={labelClassName}>Description</label>

                <input
                  type="text"
                  value={description}
                  onChange={(e) => {
                    setDescriptionError(null);
                    setDescription(e.target.value);
                  }}
                  className={inputClassName}
                />
                {descriptionError && (
                  <p className="text-xs font-medium text-error-color">
                    {descriptionError}
                  </p>
                )}
              </div>

              {/* Base Price */}
              <div className="space-y-2 sm:col-span-2">
                <label className={labelClassName}>Base Price</label>

                <input
                  type="text"
                  value={basePrice}
                  onChange={(e) => {
                    setBasePriceError(null);
                    setBasePrice(e.target.value);
                  }}
                  className={inputClassName}
                />
                {basePriceError && (
                  <p className="text-xs font-medium text-error-color">
                    {basePriceError}
                  </p>
                )}
              </div>
            </div>

            {/* Service Image */}
            <div className="space-y-3 border-t border-slate-100 pt-6 dark:border-slate-800">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                <ImageUpload
                  description="upload service image"
                  file={image}
                  onChange={handleImageChange}
                  icon={<ChartColumnBig size={25} />}
                  title="service image"
                />

                {imageError && (
                  <p className="mt-2 text-sm font-medium text-error-color">
                    {imageError}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 my-3">
                <button
                  type="submit"
                  disabled={loadingSubmit}
                  className="flex items-center justify-center gap-2 rounded-lg bg-primary-color px-6 py-3 text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save size={18} />
                  {loadingSubmit ? "Creating..." : "Create Service"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
