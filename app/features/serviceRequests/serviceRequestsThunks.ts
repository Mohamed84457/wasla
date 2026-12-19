import serviceRequestService from "@/app/services/serviceRequest.service";
import {
  getRequestsServicesRequest,
  getRequestsServicesResponse,
} from "@/app/types/requestService";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import { createAsyncThunk } from "@reduxjs/toolkit";

const getServiceRequests = createAsyncThunk<
  getRequestsServicesResponse,
  getRequestsServicesRequest,
  { rejectValue: string }
>("get-service-requests", async (dataQueries, { rejectWithValue }) => {
  try {
    const { data } =
      await serviceRequestService.getServiceRequests(dataQueries);
      console.log(data)
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export { getServiceRequests };
