import { api } from "../lib/axios";
// types
import {
  categoriesRequest,
  CategoriesResponseAdmin,
  Category,
} from "../types/category";

const adminService = {
  getAllCategories: (data: categoriesRequest) =>
    api.get<CategoriesResponseAdmin>(
      `/api/admin/service-categories?page=${data.page}&pageSize=${data.pageSize}${data.isActive !== undefined ? `&isActive=${data.isActive}` : ""}`,
    ),
  newCategory: (data: FormData) =>
    api.post("/api/admin/service-categories", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
  getCategoryById: (categoryId: string) =>
    api.get<Category>(`/api/admin/service-categories/${categoryId}`),
  updateCategory: (categoryId: string, data: FormData) =>
    api.put(`/api/admin/service-categories/${categoryId}`, data, {
      headers: {
        "Content-Type": "multipart-form-data",
      },
    }),
  deleteCategory: (categortId: string) =>
    api.delete(`/api/admin/service-categories/${categortId}`),
};

export default adminService;
