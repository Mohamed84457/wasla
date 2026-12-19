"use client";
import categoryService from "@/app/services/category.service";
import servicesService from "@/app/services/services.service";
import { VistorCategory } from "@/app/types/category";
import { providerOfferingType } from "@/app/types/services";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "@/i18n/navigation";
import { ArrowLeft, ImagePlus, RotateCcw, Save, Tags } from "lucide-react";
import Image from "next/image";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";

interface IEditPage {
  serviceId: string;
}
export default function EditService({ serviceId }: IEditPage) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [categories, setCategories] = useState<VistorCategory[] | null>(null);
  const [loadingCategories, setLoadingCategories] = useState(false);

  const [service, setService] = useState<providerOfferingType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [serviceCategoryId, setServiceCategoryId] = useState("");
  const [serviceCategoryIdError, setServiceCategoryIdError] = useState<
    string | null
  >(null);
  const [basePrice, setBasePrice] = useState("");
  const [basePriceError, setBasePriceError] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loadingSubmit, setLoadingSubmit] = useState(false);

  const router = useRouter();

  useEffect(() => {
    let isMounted = true;
    const getServiceData = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await servicesService.getMyService(serviceId);
        if (isMounted) {
          setService(data);
          setName(data.title);
          setServiceCategoryId(data.serviceCategoryId);
          setDescription(data.description);
          setImage(null);
          setPreview(data.imageUrl ? `${API_URL}${data.imageUrl}` : null);
          setBasePrice(String(data.basePrice));
          setIsActive(data.isActive);
        }
      } catch (error: any) {
        setError(error);
        showToast({
          title: "Edit service page",
          description: "Faild to get service data",
          type: "error",
        });
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    getServiceData();
    return () => {
      isMounted = false;
    };
  }, [serviceId]);

  useEffect(() => {
    let isMounted = true;
    const getCategories = async () => {
      setCategories(null);
      setLoadingCategories(true);
      try {
        const { data } = await categoryService.getAllCategories();
        if (isMounted) {
          setCategories(data);
        }
      } catch (error) {
      } finally {
        if (isMounted) {
          setLoadingCategories(false);
        }
      }
    };
    getCategories();
  }, [serviceId]);

  // Image upload
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    setImageError("");
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Maximum image size is 5 MB.");
      return;
    }

    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // handle cancle then return all state with fetched service data
  const handleCancel = () => {
    if (!service) return;

    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setName(service.title);
    setIsActive(service.isActive);
    setDescription(service.description);
    setServiceCategoryId(service.serviceCategoryId);
    setBasePrice(String(service.basePrice));
    setImage(null);

    setPreview(service.imageUrl ? `${API_URL}${service.imageUrl}` : null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // handle submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Reset errors
    setServiceCategoryIdError(null);
    setNameError(null);
    setDescriptionError(null);
    setBasePriceError(null);
    setImageError(null);

    let isValid = true;

    if (!serviceCategoryId) {
      setServiceCategoryIdError("Please select a category.");
      isValid = false;
    }
    if (!name.trim()) {
      setNameError("Service name is required.");
      isValid = false;
    }
    if (!description || !description.trim()) {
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
    if (!image && !preview) {
      setImageError("Please upload a service image.");
      isValid = false;
    }
    if (!isValid) return;

    try {
      setLoadingSubmit(true);
      const formData = new FormData();

      formData.append("ServiceCategoryId", serviceCategoryId.trim());
      formData.append("Title", name.trim());
      formData.append("Description", description.trim());
      if (image) {
        formData.append("Image", image);
      }
      formData.append("BasePrice", basePrice);
      formData.append("IsActive", String(isActive));

      await servicesService.editService({ id: serviceId, form: formData });
      showToast({
        title: "service page",
        description: "service make sucessfully",
        type: "success",
      });

      router.push("/provider/services");
    } catch (error: any) {
      const err = getErrorMessage(error);
      showToast({
        title: "service page",
        description: err ?? "Falid edit service",
        type: "error",
      });
    } finally {
      setLoadingSubmit(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0784cc] focus:ring-4 focus:ring-[#0784cc]/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600";
  if (loading) {
    return (
      <div className="h-screen p-4 md:p-6">
        <div className="flex h-[80%]  items-center justify-center">
          <Skeleton className="h-full w-full " />
        </div>
      </div>
    );
  }
  // not found
  if (!service) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <Tags size={40} className="text-secondary-text" />
        <p>service not found.</p>
        <button
          onClick={() => router.back()}
          className="text-primary-color hover:underline"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/provider/services")}
            className="rounded-lg border p-2 transition hover:bg-secondary"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-xl font-semibold">Category Details</h1>
            <p className="text-sm text-secondary-text">
              View and manage service information
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-surface p-5 shadow-sm md:p-7"
      >
        {/* service ID */}
        <div className="space-y-2">
          <label className="font-medium">service ID</label>

          <input value={service?.id} readOnly className={inputClassName} />
        </div>

        <label className="font-medium ">Service category </label>

        {loadingCategories ? (
          <Skeleton className="w-full h-15" />
        ) : (
          <div>
            <select
              className={inputClassName}
              value={serviceCategoryId}
              onChange={(e) => setServiceCategoryId(e.target.value)}
            >
              {categories &&
                categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
            {serviceCategoryIdError && (
              <p className="text-xs font-medium text-error-color">
                {serviceCategoryIdError}
              </p>
            )}
          </div>
        )}

        {/* service Name */}
        <div className="space-y-2">
          <label className="font-medium ">Service Name</label>

          <input
            value={name}
            onChange={(e) => {
              setNameError("");
              setName(e.target.value);
            }}
            maxLength={100}
            className={inputClassName}
            placeholder="service name"
          />
          {nameError && (
            <p className="text-xs font-medium text-error-color">{nameError}</p>
          )}

          <label className="font-medium ">Service Description</label>

          <input
            value={description}
            onChange={(e) => {
              setDescriptionError("");
              setDescription(e.target.value);
            }}
            maxLength={500}
            className={inputClassName}
            placeholder="service Description"
          />
          {descriptionError && (
            <p className="text-xs font-medium text-error-color">
              {descriptionError}
            </p>
          )}

          <label className="font-medium ">Service price</label>

          <input
            type="text"
            value={basePrice}
            onChange={(e) => {
              setBasePriceError("");
              setBasePrice(e.target.value);
            }}
            maxLength={100}
            className={inputClassName}
            placeholder="service price"
          />
          {basePriceError && (
            <p className="text-xs font-medium text-error-color">
              {basePriceError}
            </p>
          )}
        </div>

        {/* service Image */}
        <div className="space-y-3">
          <label className="font-medium mb-2">service Image</label>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={loadingSubmit}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed p-5">
            {preview ? (
              <Image
                src={preview}
                alt={name}
                width={160}
                height={160}
                unoptimized={preview.startsWith("blob:")}
                className="h-36 w-36 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-36 w-36 items-center justify-center rounded-xl bg-secondary">
                <ImagePlus size={40} className="text-secondary-text" />
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg border px-4 py-2 text-sm transition hover:bg-secondary"
              >
                Change Image
              </button>

              {preview && (
                <button
                  type="button"
                  onClick={() => {
                    if (preview.startsWith("blob:")) {
                      URL.revokeObjectURL(preview);
                    }
                    setImage(null);
                    setPreview(null);

                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Remove Image
                </button>
              )}
            </div>

            {image && (
              <p className="max-w-full truncate text-xs text-secondary-text">
                {image.name}
              </p>
            )}
          </div>
          {imageError && (
            <p className="text-xs font-medium text-error-color">{imageError}</p>
          )}
        </div>

        {/* Active Status */}
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <p className="font-medium">service Status</p>
            <p className="text-sm text-secondary-text">
              {isActive
                ? "This category is currently active"
                : "This category is currently inactive"}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={isActive}
            onClick={() => setIsActive((prev) => !prev)}
            className={`relative h-6 w-11 rounded-full transition disabled:cursor-default ${
              isActive ? "bg-success-color" : "bg-gray-400"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                isActive ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loadingSubmit}
            className="flex items-center justify-center gap-2 rounded-lg border px-5 py-3 transition hover:bg-secondary disabled:opacity-50"
          >
            <RotateCcw size={17} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={loadingSubmit}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary-color px-6 py-3 text-white transition hover:bg-primary-hover disabled:opacity-50"
          >
            <Save size={18} />

            {loadingSubmit ? <Spinner /> : "save"}
          </button>
        </div>
      </form>
    </div>
  );
}
