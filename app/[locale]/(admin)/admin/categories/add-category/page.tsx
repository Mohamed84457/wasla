"use client";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// thunks
import { newCategory } from "@/app/features/admin/categories/categoriesThunks";

import { useState, FormEvent } from "react";
import {
  ArrowLeft,
  Save,
  Tags,
  ChartColumnBig,
} from "lucide-react";
import { useRouter } from "next/navigation";
import showToast from "@/app/utils/showToast";
import ImageUpload from "@/app/[locale]/(website)/account/provider/config/components/imageUpload";

export default function AddCategoryPage() {
  // store
  const dispatch = useAppDispatch();
  const { loadingNewCategory, errorNewCategory } = useAppSelector(
    (state) => state.adminCategories,
  );
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [nameError, setNameError] = useState<null | string>(null);
  const [imageError, setImageError] = useState<null | string>(null);

  const handleImageChange = (file: File | undefined) => {
    if (!file) return;
    setImageError("");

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setNameError("Category name is required");
      return;
    }
    if (!image) {
      setImageError("Please upload a category image.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("Name", name.trim());
      formData.append("Description", description.trim());
      formData.append("Image", image);

      await dispatch(newCategory(formData)).unwrap();

      showToast({
        title: "new category",
        description: `${name} category made successfully.`,
        type: "success",
      });
      setName("");
      setDescription("");
      setImage(null);

      router.push("/admin/categories");
    } catch (error) {
      showToast({
        title: "new category",
        description: errorNewCategory ?? "Failed to create category.",
        type: "error",
      });
    }
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-transparent px-4 py-3 mt-2  outline-none transition focus:border-primary-color focus:ring-1 focus:ring-primary-color";

  return (
    <div className="min-h-screen p-4 md:p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border p-2 transition hover:bg-secondary"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-xl font-semibold tracking-wide">
              Add Category
            </h1>
            <p className="text-sm text-secondary-text">
              Create a new service category
            </p>
          </div>
        </div>

        <Tags size={30} className="text-secondary-text" />
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-surface p-5 shadow-sm md:p-7"
      >
        {/* Category Name */}
        <div className="space-y-2">
          <div>
            <label className="font-medium">
              Category Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => {
                setNameError("");
                setName(e.target.value);
              }}
              placeholder="e.g. Plumbing, Electrical..."
              maxLength={100}
              className={inputClass}
            />
            <p className="text-right text-xs text-secondary-text">
              {name.length}/100
            </p>
            {/* error name */}
            {nameError && (
              <p className="text-sm text-error-color mb-2">{nameError}</p>
            )}
          </div>
          <div>
            {/* description */}
            <label className="font-medium">Category Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. description..."
              maxLength={100}
              className={inputClass}
            />

            <p className="text-right text-xs text-secondary-text">
              {name.length}/100
            </p>
          </div>
        </div>

        <div>
          {/* Image Upload */}
          <ImageUpload
            title="category image"
            description="upload category image"
            file={image}
            icon={<ChartColumnBig size={25} />}
            onChange={(file) => handleImageChange(file)}
          />

          {/* error name */}
          {imageError && (
            <p className="text-sm text-error-color mb-2">{imageError}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={loadingNewCategory}
            onClick={() => router.back()}
            className="rounded-lg border px-5 py-3 transition hover:bg-secondary disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loadingNewCategory}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary-color px-6 py-3 text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={18} />
            {loadingNewCategory ? "Creating..." : "Create Category"}
          </button>
        </div>
      </form>
    </div>
  );
}
