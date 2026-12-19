"use client";
// icons
import { ChartColumnBig, Eye, Plus, Trash } from "lucide-react";

import Image from "next/image";
import { useEffect, useState } from "react";
//store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import {
  getCategories,
  deleteCategory,
} from "@/app/features/admin/categories/categoriesThunks";

import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Category } from "@/app/types/category";
// components
import ConfirmDialog from "@/app/components/Ui/Home/confirmDialog";

type FilterType = "All" | "Active" | "NotActive";

export default function CategoriesPage() {
  // dialog
  const [open, setOpen] = useState(false);
  const [deleteCategoryId, setDeleteCategoryId] = useState<null | string>(null);

  const [type, setType] = useState<FilterType>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const dispatch = useAppDispatch();

  const {
    data,
    categoryError,
    loading,
    deletingCategory,
    errorDeleteCategory,
  } = useAppSelector((state) => state.adminCategories);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // Fetch categories whenever filters or pagination change
  useEffect(() => {
    const isActive = type === "All" ? undefined : type === "Active";

    dispatch(
      getCategories({
        page,
        pageSize,
        ...(isActive !== undefined && { isActive }),
      }),
    )
      .unwrap()
      .catch((error) => {
        showToast({
          title: "Categories",
          description: error || categoryError || "Failed to get categories",
          type: "error",
        });
      });
  }, [dispatch, page, pageSize, type]);

  // Change filter
  const handleFilterChange = (newType: FilterType) => {
    setType(newType);
    setPage(1);
  };

  // handel open dialog
  const openConfirmationDialog = (categoryId: string) => {
    setOpen(true);
    setDeleteCategoryId(categoryId);
  };
  // handel close dialog
  const closeConfirmationDialog = () => {
    setOpen(false);
  };

  // handel Dlete Category
  const handelDleteCategory = async (categoryId: string | null) => {
    if (!categoryId) return;
    try {
      await dispatch(deleteCategory(categoryId)).unwrap();

      showToast({
        title: "delete category",
        description: "delete category success",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "delete category",
        description: errorDeleteCategory ?? "Falid to delete category",
        type: "error",
      });
    } finally {
      closeConfirmationDialog();
    }
  };

  // Change page size
  const handlePageSizeChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setPageSize(Number(event.target.value));
    setPage(1);
  };

  const buttonClass =
    "rounded-md px-3 py-2 tracking-wider shadow-md transition-all duration-150 active:translate-y-1 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

  const filters: {
    label: string;
    value: FilterType;
    color: string;
  }[] = [
    {
      label: "All",
      value: "All",
      color: "bg-primary-color hover:bg-primary-hover",
    },
    {
      label: "Active",
      value: "Active",
      color: "bg-success-color hover:bg-green-700",
    },
    {
      label: "Not Active",
      value: "NotActive",
      color: "bg-error-color hover:bg-red-700",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Filters */}
      <div className="my-3 flex justify-end gap-3 px-3">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            disabled={loading}
            onClick={() => handleFilterChange(filter.value)}
            className={`${buttonClass} ${filter.color} text-white ${
              type === filter.value
                ? "ring-2 ring-offset-2 ring-primary-color"
                : ""
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xl tracking-wider">Categories</span>
          <ChartColumnBig size={32} className="text-secondary-text" />
        </div>

        <Link
          href={"/admin/categories/add-category"}
          className="rounded-md bg-primary-color p-2 text-white transition-all hover:bg-primary-hover active:scale-95"
          aria-label="Add category"
        >
          <Plus />
        </Link>
      </div>

      {/* Loading */}
      {loading || !data ? (
        <div className="flex flex-col gap-3 p-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : (
        <>
          {/* Categories */}
          <div className="flex flex-col gap-3 p-3">
            {data.items.length > 0 ? (
              data.items.map((category: Category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between gap-2  w-full cursor-pointer rounded-lg border p-3 shadow transition-all duration-150 hover:shadow-md"
                >
                  {/* Image and name */}
                  <div className="flex min-w-0 items-center  gap-3">
                    {category.imageUrl ? (
                      <Image
                        src={`${API_URL}${category.imageUrl}`}
                        alt={category.name}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-lg bg-secondary/50" />
                    )}

                    <span className="truncate font-medium">
                      {category.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Status */}
                    <span
                      className={`rounded-full px-4 py-1 text-xs ${
                        category.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {category.isActive ? "Active" : "Inactive"}
                    </span>
                    {/* delete */}
                    <button
                      type="button"
                      onClick={() => {
                        openConfirmationDialog(category.id);
                      }}
                      disabled={deletingCategory}
                      className={`cursor-pointer rounded-md p-2  transition hover:bg-secondary hover:text-red-500  ${deletingCategory ? " cursor-not-allowed " : ""}`}
                      aria-label={`View ${category.name}`}
                    >
                      <Trash size={20} />
                    </button>
                    {/* View */}
                    <Link
                      href={`/admin/categories/${category.id}`}
                      className="cursor-pointer rounded-md p-2 transition hover:bg-secondary"
                      aria-label={`View ${category.name}`}
                    >
                      <Eye size={20} />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-secondary-text">
                No categories found.
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-center gap-3 p-3">
            {/* Previous */}
            <button
              type="button"
              disabled={!data.hasPreviousPage || loading}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="rounded-md border px-4 py-2 transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {/* Page selection */}
            <select
              value={page}
              disabled={loading || data.totalPages === 0}
              onChange={(e) => setPage(Number(e.target.value))}
              className="rounded-md border bg-transparent px-3 py-2 outline-none"
              aria-label="Select page"
            >
              {Array.from(
                { length: data.totalPages },
                (_, index) => index + 1,
              ).map((pageNumber) => (
                <option key={pageNumber} value={pageNumber}>
                  Page {pageNumber}
                </option>
              ))}
            </select>

            {/* Page size */}
            <select
              value={pageSize}
              disabled={loading}
              onChange={handlePageSizeChange}
              className="rounded-md border bg-transparent px-3 py-2 outline-none"
              aria-label="Categories per page"
            >
              {[5, 10, 15, 20, 30].map((size) => (
                <option key={size} value={size}>
                  {size} / page
                </option>
              ))}
            </select>

            {/* Next */}
            <button
              type="button"
              disabled={!data.hasNextPage || loading}
              onClick={() => setPage((prev) => prev + 1)}
              className="rounded-md border px-4 py-2 transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>

          {/* Pagination information */}
          <p className="pb-5 text-center text-sm text-secondary-text">
            Page {data.page} of {data.totalPages} · Total categories:{" "}
            {data.totalCount}
          </p>
        </>
      )}
      <ConfirmDialog
        open={open}
        label="Delete Category?"
        description="Are you sure you want to delete this category? This action cannot be undone."
        onCancel={closeConfirmationDialog}
        onClick={() => handelDleteCategory(deleteCategoryId)}
      />
    </div>
  );
}
