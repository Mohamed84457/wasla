import { myProviderOfferingResponse } from "@/app/types/services";
import { createSlice } from "@reduxjs/toolkit";
import {
  deleteOffering,
  editServiceOffering,
  getMYOfferings,
} from "./providerOfferingsthunks";

interface StateType {
  offerings: myProviderOfferingResponse | null;
  loading: boolean;
  error: string | null;
  deletingOffering: boolean;
  errorDelete: string | null;
  editingService: boolean;
  errorEditService: string | null;
}

const initialState: StateType = {
  offerings: null,
  loading: false,
  error: null,
  deletingOffering: false,
  errorDelete: null,
  editingService: false,
  errorEditService: null,
};

const providerOfferingsSlice = createSlice({
  name: "provider-offerings",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMYOfferings.pending, (state, action) => {
        state.loading = true;
        state.offerings = null;
        state.error = null;
      })
      .addCase(getMYOfferings.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.offerings = action.payload;
      })
      .addCase(getMYOfferings.rejected, (state, action) => {
        state.loading = false;
        state.offerings = null;
        state.error = action.payload ?? "Falid to get my offerings";
      });
    builder
      .addCase(deleteOffering.pending, (state, action) => {
        state.deletingOffering = true;
        state.errorDelete = null;
      })
      .addCase(deleteOffering.fulfilled, (state, action) => {
        state.deletingOffering = false;
        state.errorDelete = null;
        const newServices = state.offerings?.items.map((o) =>
          o.id == action.payload ? { ...o, isActive: false } : o,
        );
        if (state.offerings) {
          state.offerings.items = newServices ?? [];
        }
      })
      .addCase(deleteOffering.rejected, (state, action) => {
        state.deletingOffering = false;
        state.errorDelete = action.payload ?? "Falid to delete service";
      });

    builder
      .addCase(editServiceOffering.pending, (state, action) => {
        state.editingService = true;
        state.errorEditService = null;
      })
      .addCase(editServiceOffering.fulfilled, (state, action) => {
        state.editingService = false;
        state.errorEditService = null;
        const newService = state.offerings?.items.map((o) =>
          o.id == action.payload.id ? action.payload : o,
        );
        if (state.offerings) {
          state.offerings.items = newService ?? [];
        }
      })
      .addCase(editServiceOffering.rejected, (state, action) => {
        state.editingService = false;
        state.errorEditService = action.payload ?? "Faild to edit service";
      });
  },
});

export default providerOfferingsSlice.reducer;
