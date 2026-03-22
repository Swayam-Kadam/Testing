import { somethingWentWrong } from "@/constants/SchemaValidation";
import { axiosReact } from "@/services/api";
import { 
  FETCH_SETTING,
  FETCH_ISSUE_CUSTOM_FIELD
 } from "@/services/url";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const fetchSettings = createAsyncThunk(
  `setting/fetchSettings`,
  async (payload, thunkAPI) => {
    try {
      const params = new URLSearchParams();
      if (payload?.region) {
        params.append("region", encodeURIComponent(payload?.region));
      }
      if (payload?.account_id) {
        params.append("account_id", encodeURIComponent(payload?.account_id));
      }
      if (payload?.project_id) {
        params.append("project_id", encodeURIComponent(payload?.project_id));
      }
      const response = await axiosReact.get(
        FETCH_SETTING + `?${params.toString()}`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const fetchCustomizedField = createAsyncThunk(
  `setting/fetchCustomizedField`,
  async (payload, thunkAPI) => {
    try {
      const params = new URLSearchParams();
      if (payload?.region) {
        params.append("region", encodeURIComponent(payload?.region));
      }
      if (payload?.account_id) {
        params.append("account_id", encodeURIComponent(payload?.account_id));
      }
      if (payload?.project_id) {
        params.append("project_id", encodeURIComponent(payload?.project_id));
      }
      const response = await axiosReact.get(
        FETCH_ISSUE_CUSTOM_FIELD + `?${params.toString()}`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const addCustomField = createAsyncThunk(
  `setting/addCustomField`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(FETCH_ISSUE_CUSTOM_FIELD, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const deleteCustomField = createAsyncThunk(
  `setting/deleteCustomField`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.delete(FETCH_ISSUE_CUSTOM_FIELD + `${payload}/`);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const updateCustomField = createAsyncThunk(
  `setting/updateCustomField`,
  async (payload,id, thunkAPI) => {
    try {
      const response = await axiosReact.put(FETCH_ISSUE_CUSTOM_FIELD + `${payload.id}/`,payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

const settingState = {
  settingList: [],
  settingListLoading: false,
  customField:[],
  customFieldLoading:false,
};

const issuesSlice = createSlice({
  name: "setting",
  initialState: settingState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchSettings.pending, (state) => {
      state.settingListLoading = true;
      state.settingList = [];
    });
    builder.addCase(fetchSettings.fulfilled, (state, action) => {
      state.settingListLoading = false;
      state.settingList = action.payload.data;
    });
    builder.addCase(fetchSettings.rejected, (state) => {
      state.settingListLoading = false;
      state.settingList = [];
    });

    //fetch Custom Field
    builder.addCase(fetchCustomizedField.pending, (state) => {
      state.customFieldLoading = true;
      state.customField = [];
    });
    builder.addCase(fetchCustomizedField.fulfilled, (state, action) => {
      state.customFieldLoading = false;
      state.customField = action.payload.data;
    });
    builder.addCase(fetchCustomizedField.rejected, (state) => {
      state.customFieldLoading = false;
      state.customField = [];
    });
  },
});

export const {} = issuesSlice.actions;
export default issuesSlice.reducer;
