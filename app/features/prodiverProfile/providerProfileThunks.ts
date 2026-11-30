// services
import providerService from "@/app/services/provider.service";

import { createAsyncThunk } from "@reduxjs/toolkit";
// types
import type { ProviderType } from "@/app/types/provider";

import { getErrorMessage } from "@/app/utils/getErrorMessage";

const getProviderProfile = createAsyncThunk<
  ProviderType,
  void,
  { rejectValue: string }
>("provider/getProviderProfile", async (_, { rejectWithValue }) => {
  try {
    const { data } = await providerService.getProfile();
    
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});
// submit verified provider
const submitVerifiedProvider = createAsyncThunk<
  void,
  FormData,
  { rejectValue: string }
>("provider/submitverified", async (data, { rejectWithValue }) => {
  try {
    await providerService.submitVerifiedProvider(data);
  } catch (error) {
    console.log(rejectWithValue(getErrorMessage(error)))
    return rejectWithValue(getErrorMessage(error));
  }
});
// change avilablity
const changeAvilability = createAsyncThunk<
  boolean,
  boolean,
  { rejectValue: string }
>("provider/change-avilability", async (data, { rejectWithValue }) => {
  try {
    await providerService.changeAvilability(data);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});
export { getProviderProfile, submitVerifiedProvider, changeAvilability };
