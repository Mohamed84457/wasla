"use client";

import { useEffect, useRef, useState, ChangeEvent, FormEvent } from "react";
import {
  ArrowLeft,
  Edit,
  Save,
  X,
  ImagePlus,
  Tags,
  RotateCcw,
} from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// utils
import showToast from "@/app/utils/showToast";
//  thunks
import {
  getCategoryById,
  updateCategory,
} from "@/app/features/admin/categories/categoriesThunks";
import { Category } from "@/app/types/category";
import { clearCategory } from "@/app/features/admin/categories/categoriesSlice";
import ImageUpload from "@/app/[locale]/(website)/account/provider/config/components/imageUpload";
import { Skeleton } from "@/components/ui/skeleton";

export default function CategoryDetailsPage() {
  // const { categoryId } = await params;
  const params = useParams();
  const categoryId = params.categoryId as string;

  // store
  const dispatch = useAppDispatch();
  const {
    reviewCategory,
    loadingCategory,
    errorGetCategory,
    updatingCategory,
    errorUpdateCategory,
  } = useAppSelector((state) => state.adminCategories);

  const router = useRouter();

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const fileInputRef = useRef<HTMLInputElement>(null);

  // const [category, setCategory] = useState<Category | null>(null);
  // const [originalCategory, setOriginalCategory] = useState<CategoryForm | null>(
  //   null,
  // );

  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // Fetch category

  // 1) Fetch
  useEffect(() => {
    dispatch(getCategoryById(categoryId))
      .unwrap()
      .catch(() => {
        showToast({
          title: "Category",
          description: errorGetCategory ?? "Failed to load category.",
          type: "error",
        });
      });
    // .finally(() => setLoading(false));

    return () => {
      dispatch(clearCategory());
    };
  }, [dispatch, categoryId]);

  // 2) Sync form state whenever the store's category changes
  useEffect(() => {
    if (!reviewCategory) return;

    setName(reviewCategory.name);
    setDescription(reviewCategory?.description ?? "");
    setIsActive(reviewCategory.isActive);
    setImage(null);
    setIsEditing(false);
    setPreview(
      reviewCategory.imageUrl ? `${API_URL}${reviewCategory.imageUrl}` : null,
    );
  }, [reviewCategory, API_URL]);

  // Image upload
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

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

    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Cancel editing
  const handleCancel = () => {
    if (!reviewCategory) return;

    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setName(reviewCategory.name);
    setIsActive(reviewCategory.isActive);
    setImage(null);

    setPreview(
      reviewCategory.imageUrl ? `${API_URL}${reviewCategory.imageUrl}` : null,
    );

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setIsEditing(false);
  };

  // Save changes
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast({
        title: "Validation",
        description: "Category name is required.",
        type: "error",
      });
      return;
    }

    if (!reviewCategory) return;

    try {
      const formData = new FormData();

      formData.append("Name", name.trim());
      if (description) formData.append("Description", description.trim());
      formData.append("IsActive", String(isActive));
      if (image) {
        formData.append("Image", image);
      }

      await dispatch(
        updateCategory({ categortId: categoryId, data: formData }),
      ).unwrap();

      showToast({
        title: "review category",
        description: "update Category sucess.",
        type: "success",
      });
      setIsEditing(false);

      // After successful API response:
      // Update category and originalCategory with returned data.
    } catch (error) {
      showToast({
        title: "Category",
        description: errorUpdateCategory ?? "Failed to update category.",
        type: "error",
      });
    }
  };

  const inputClass = `w-full rounded-lg border border-border bg-transparent my-2 px-4 py-3 outline-none transition ${
    isEditing
      ? "focus:border-primary-color focus:ring-1 focus:ring-primary-color"
      : "cursor-default bg-secondary/30"
  }`;

  if (loadingCategory) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Skeleton className="h-3/4 w-4-6 " />
      </div>
    );
  }
  // not found
  if (!reviewCategory) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <Tags size={40} className="text-secondary-text" />
        <p>Category not found.</p>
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
            onClick={() => router.back()}
            className="rounded-lg border p-2 transition hover:bg-secondary"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-xl font-semibold">Category Details</h1>
            <p className="text-sm text-secondary-text">
              View and manage category information
            </p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 rounded-lg bg-primary-color px-5 py-2.5 text-white transition hover:bg-primary-hover"
          >
            <Edit size={18} />
            Edit Category
          </button>
        )}
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-surface p-5 shadow-sm md:p-7"
      >
        {/* Category ID */}
        <div className="space-y-2">
          <label className="font-medium">Category ID</label>

          <input value={reviewCategory.id} readOnly className={inputClass} />
        </div>

        {/* Category Name */}
        <div className="space-y-2">
          <label className="font-medium ">Category Name</label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            readOnly={!isEditing}
            maxLength={100}
            className={inputClass}
            placeholder="Category name"
          />
          <label className="font-medium ">Category Description</label>

          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            readOnly={!isEditing}
            maxLength={100}
            className={inputClass}
            placeholder="Category Description"
          />
        </div>

        {/* Category Image */}
        <div className="space-y-3">
          <label className="font-medium mb-2">Category Image</label>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={!isEditing}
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

            {isEditing && (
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
            )}

            {image && (
              <p className="max-w-full truncate text-xs text-secondary-text">
                {image.name}
              </p>
            )}
          </div>
        </div>

        {/* Active Status */}
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <p className="font-medium">Category Status</p>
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
            disabled={!isEditing}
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
        {isEditing && (
          <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={updatingCategory}
              onClick={handleCancel}
              className="flex items-center justify-center gap-2 rounded-lg border px-5 py-3 transition hover:bg-secondary disabled:opacity-50"
            >
              <RotateCcw size={17} />
              Cancel
            </button>

            <button
              type="submit"
              disabled={updatingCategory}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary-color px-6 py-3 text-white transition hover:bg-primary-hover disabled:opacity-50"
            >
              <Save size={18} />
              {updatingCategory ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
