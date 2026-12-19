import adminService from "@/app/services/admin.service";
import {
  categoriesRequest,
  CategoriesResponseAdmin,
  Category,
} from "@/app/types/category";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import { createAsyncThunk } from "@reduxjs/toolkit";

// get all category
const getCategories = createAsyncThunk<
  CategoriesResponseAdmin,
  categoriesRequest,
  { rejectValue: string }
>(
  "admin/categories",
  async (queryData = { page: 1, pageSize: 10 }, { rejectWithValue }) => {
    try {
      const { data } = await adminService.getAllCategories(queryData);
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// new category
const newCategory = createAsyncThunk<void, FormData, { rejectValue: string }>(
  "/admin/new-category",
  async (data, { rejectWithValue }) => {
    try {
      await adminService.newCategory(data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// get category by id
const getCategoryById = createAsyncThunk<
  Category,
  string,
  { rejectValue: string }
>("admin/get-category", async (categoryId, { rejectWithValue }) => {
  try {
    const { data } = await adminService.getCategoryById(categoryId);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// update category
const updateCategory = createAsyncThunk<
  Category,
  { categortId: string; data: FormData },
  { rejectValue: string }
>("admin/update-category", async (updatedata, { rejectWithValue }) => {
  try {
    const { data } = await adminService.updateCategory(
      updatedata.categortId,
      updatedata.data,
    );
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// delete category
const deleteCategory = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("admin/delete-category", async (categoryId, { rejectWithValue }) => {
  try {
    await adminService.deleteCategory(categoryId);
    return categoryId;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});
export {
  getCategories,
  newCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
