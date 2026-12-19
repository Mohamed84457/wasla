import servicesService from "@/app/services/services.service";
import {
  editMyProviderOfferingRequest,
  editMyProviderOfferingResponse,
  myProviderOfferingRequest,
  myProviderOfferingResponse,
} from "@/app/types/services";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import { createAsyncThunk } from "@reduxjs/toolkit";

// get my offerings
const getMYOfferings = createAsyncThunk<
  myProviderOfferingResponse,
  myProviderOfferingRequest,
  { rejectValue: string }
>("get-my-offerings", async (queries, { rejectWithValue }) => {
  try {
    const { data } = await servicesService.getMyServices(queries);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// delete my offering
const deleteOffering = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("delete-offering", async (id, { rejectWithValue }) => {
  try {
    await servicesService.deleteService(id);
    return id;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// edit service offering
const editServiceOffering = createAsyncThunk<
  editMyProviderOfferingResponse,
  editMyProviderOfferingRequest,
  { rejectValue: string }
>("edit-service", async (dataRequest, { rejectWithValue }) => {
  try {
    const { data } = await servicesService.editService(dataRequest);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export { getMYOfferings, deleteOffering ,editServiceOffering};
