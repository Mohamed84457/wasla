import { getRequestsServicesResponse } from "@/app/types/requestService";
import { createSlice } from "@reduxjs/toolkit";
import { getServiceRequests } from "./serviceRequestsThunks";

interface StateType {
  serviceRequests: getRequestsServicesResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: StateType = {
  serviceRequests: null,
  loading: false,
  error: null,
};

const serviceRequestsSlice = createSlice({
  name: "service-requests",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getServiceRequests.pending, (state, action) => {
        state.loading = true;
        state.serviceRequests = null;
        state.error = null;
      })
      .addCase(getServiceRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.serviceRequests = action.payload;
      })
      .addCase(getServiceRequests.rejected, (state, action) => {
        state.loading = false;
        state.serviceRequests = null;
        state.error = action.payload ?? "Falid fetched services requests";
      });
  },
});

export default serviceRequestsSlice.reducer;
export const {} = serviceRequestsSlice.actions;
