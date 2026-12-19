import { CategoriesResponseAdmin, Category } from "@/app/types/category";
import { createSlice } from "@reduxjs/toolkit";
// thunks
import {
  deleteCategory,
  getCategories,
  getCategoryById,
  newCategory,
  updateCategory,
} from "./categoriesThunks";

interface categoryState {
  data: CategoriesResponseAdmin | null;
  loading: boolean;
  categoryError: string | null;
  //   new category
  loadingNewCategory: boolean;
  errorNewCategory: string | null;
  //   get category
  loadingCategory: boolean;
  errorGetCategory: null | string;
  reviewCategory: Category | null;
  // update category
  updatingCategory: boolean;
  errorUpdateCategory: string | null;
  // deleting
  deletingCategory: boolean;
  errorDeleteCategory: null | string;
}

const initialState: categoryState = {
  data: null,
  loading: false,
  categoryError: null,
  //   new category
  loadingNewCategory: false,
  errorNewCategory: null,
  //   get category
  loadingCategory: false,
  errorGetCategory: null,
  reviewCategory: null,
  // update ctegory
  updatingCategory: false,
  errorUpdateCategory: null,
  // delete category
  deletingCategory: false,
  errorDeleteCategory: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState: initialState,
  reducers: {
    clearCategory: (state) => {
      state.reviewCategory = null;
      state.loadingCategory = false;
      state.errorGetCategory = null;
    },
    disActiveCategory: (state, categoryId) => {
      if (!state.data) return;
      const updatedCategories = state.data.items.map((c) => {
        if (c.id == String(categoryId)) return { ...c, isActive: false };
        return c;
      });
      state.data.items = updatedCategories;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state, action) => {
        state.loading = true;
        state.categoryError = null;
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryError = null;
        state.data = action.payload;
      })
      .addCase(getCategories.rejected, (state, action) => {
        ((state.loading = false), (state.data = null));
        state.categoryError = action.payload ?? "Falid to get categories";
      });
    builder
      .addCase(newCategory.pending, (state, action) => {
        state.loadingNewCategory = true;
        state.errorNewCategory = null;
      })
      .addCase(newCategory.fulfilled, (state, action) => {
        ((state.loadingNewCategory = false), (state.errorNewCategory = null));
      })
      .addCase(newCategory.rejected, (state, action) => {
        ((state.loadingNewCategory = false),
          (state.errorNewCategory =
            action.payload ?? "Falid To make new category"));
      });
    builder
      .addCase(getCategoryById.pending, (state, action) => {
        ((state.loadingCategory = true), (state.errorGetCategory = null));
      })
      .addCase(getCategoryById.fulfilled, (state, action) => {
        state.loadingCategory = false;
        state.errorGetCategory = null;
        state.reviewCategory = action.payload;
      })
      .addCase(getCategoryById.rejected, (state, action) => {
        state.loadingCategory = false;
        state.errorGetCategory = action.payload ?? "Falid to get category";
        state.reviewCategory = null;
      });
    builder
      .addCase(updateCategory.pending, (state, action) => {
        state.updatingCategory = true;
        state.errorUpdateCategory = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.updatingCategory = false;
        state.errorUpdateCategory = null;
        state.reviewCategory = action.payload;
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.updatingCategory = false;
        state.errorUpdateCategory = action.payload ?? "Falid udpate category";
      });
    builder
      .addCase(deleteCategory.pending, (state, action) => {
        state.deletingCategory = true;
        state.errorDeleteCategory = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.deletingCategory = false;
        state.errorDeleteCategory = null;

        if (!state.data) return;
        const updatedCategories = state.data.items.map((c) => {
          if (c.id == action.payload) return { ...c, isActive: false };
          return c;
        });
        state.data.items = updatedCategories;
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.deletingCategory = false;
        state.errorDeleteCategory =
          action.payload ?? "Falid to delete category";
      });
  },
});

export default categorySlice.reducer;
export const { clearCategory } = categorySlice.actions;
