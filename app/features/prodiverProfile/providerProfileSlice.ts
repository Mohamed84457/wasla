import { ProviderType } from "@/app/types/provider";
import { createSlice } from "@reduxjs/toolkit";
// thunks
import {
  getProviderProfile,
  submitVerifiedProvider,
  changeAvilability,
} from "./providerProfileThunks";

interface providerProfileState {
  data: ProviderType | null;
  loadingProfile: boolean;
  errorProfile: string | null;
  //   submit verified
  submitingVerifiedProvider: boolean;
  errorVerifiedProvider: null | string;
  //   change avilability
  changingAvilability: boolean;
  errorChangeAvilability: string | null;
}

const initialState: providerProfileState = {
  data: null,
  loadingProfile: false,
  errorProfile: null,
  submitingVerifiedProvider: false,
  errorVerifiedProvider: null,
  changingAvilability: false,
  errorChangeAvilability: null,
};

const providerProfileSlice = createSlice({
  name: "provider",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProviderProfile.pending, (state) => {
        state.loadingProfile = true;
        state.errorProfile = null;
      })
      .addCase(getProviderProfile.fulfilled, (state, action) => {
        state.loadingProfile = false;
        ((state.errorProfile = null), (state.data = action.payload));
      })
      .addCase(getProviderProfile.rejected, (state, action) => {
        state.loadingProfile = false;
        state.errorProfile = action.payload ?? "Faild to get provider profile";
      });

    builder
      .addCase(submitVerifiedProvider.pending, (state, action) => {
        state.submitingVerifiedProvider = true;
        state.errorVerifiedProvider = null;
      })
      .addCase(submitVerifiedProvider.fulfilled, (state, action) => {
        state.submitingVerifiedProvider = false;
        state.errorVerifiedProvider = null;
        if (state.data) {
          state.data.status = "Pending";
        }
      })
      .addCase(submitVerifiedProvider.rejected, (state, action) => {
        state.submitingVerifiedProvider = false;
        state.errorVerifiedProvider = null;
      });

    builder
      .addCase(changeAvilability.pending, (state, action) => {
        state.changingAvilability = true;
        state.errorChangeAvilability = null;
      })
      .addCase(changeAvilability.fulfilled, (state, action) => {
        state.changingAvilability = false;
        state.errorChangeAvilability = null;
        if (state.data) {
          state.data.isAvailable = action.payload;
        }
      })
      .addCase(changeAvilability.rejected, (state, action) => {
        ((state.changingAvilability = false),
          (state.errorChangeAvilability =
            action.payload ?? "Faild to change avilability"));
      });
  },
});

export default providerProfileSlice.reducer;
// export {}=providerProfileSlice.actions
