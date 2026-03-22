import { somethingWentWrong } from "@/constants/SchemaValidation";
import { axiosReact } from "@/services/api";
import {
  GET_ALL_DELETED_ISSUE,
  GET_ALL_ISSUES,
  PERMANENT_DELETE,
  UPDATE_ESCALATION_LEVEL,
} from "@/services/url";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { getStatusByValue } from "../constant";

export const fetchIssues = createAsyncThunk(
  `issues/fetchIssues`,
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
      if (payload?.start_date) {
        params.append("start_date", encodeURIComponent(payload?.start_date));
      }
      if (payload?.end_date) {
        params.append("end_date", encodeURIComponent(payload?.end_date));
      }
      const response = await axiosReact.get(
        GET_ALL_ISSUES + `?${params.toString()}`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const fetchDeletedIssues = createAsyncThunk(
  `issues/fetchDeletedIssues`,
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
      if (payload?.start_date) {
        params.append("start_date", encodeURIComponent(payload?.start_date));
      }
      if (payload?.end_date) {
        params.append("end_date", encodeURIComponent(payload?.end_date));
      }
      const response = await axiosReact.get(
        GET_ALL_DELETED_ISSUE + `?${params.toString()}`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const deleteIssues = createAsyncThunk(
  `issues/deleteIssues`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.delete(
        GET_ALL_DELETED_ISSUE + `${payload}/`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const permanentDeleteIssues = createAsyncThunk(
  `issues/permanentDeleteIssues`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.delete(
        PERMANENT_DELETE + `${payload}/`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const updateIssueLevel = createAsyncThunk(
  `issues/updateIssueLevel`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.patch(
        UPDATE_ESCALATION_LEVEL + `${payload?.id}/`,
        payload?.payload
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

const issuesState = {
  issuesList: [],
  issuesListLoading: false,
  deletedIssueList: [],
  deletedIssueListLoading: false,
};
const issuesSlice = createSlice({
  name: "issues",
  initialState: issuesState,
  reducers: {},
  extraReducers: (builder) => {
    //fetch issues
    builder.addCase(fetchIssues.pending, (state) => {
      state.issuesListLoading = true;
      state.issuesList = [];
    });
    builder.addCase(fetchIssues.fulfilled, (state, action) => {
      state.issuesListLoading = false;
      state.issuesList = action.payload.data?.map((item) => ({
        ...item,
        assignToLabels: item?.assign_to?.join(", ") || null,
        watchersLabels: item?.watchers?.join(", ") || null,
        statusLabel: item?.status ? getStatusByValue(item?.status) : null,
      }));
    });
    builder.addCase(fetchIssues.rejected, (state) => {
      state.issuesListLoading = false;
      state.issuesList = [];
    });

    //fetchDeletedIssues
    builder.addCase(fetchDeletedIssues.pending, (state) => {
      state.deletedIssueList = [];
      state.deletedIssueListLoading = true;
    });
    builder.addCase(fetchDeletedIssues.fulfilled, (state, action) => {
      state.deletedIssueListLoading = false;
      state.deletedIssueList = action.payload.data?.map((item) => ({
        ...item,
        assignToLabels: item?.assign_to?.join(", ") || null,
        watchersLabels: item?.watchers?.join(", ") || null,
        statusLabel: item?.status ? getStatusByValue(item?.status) : null,
      }));
    });
    builder.addCase(fetchDeletedIssues.rejected, (state) => {
      state.deletedIssueList = [];
      state.deletedIssueListLoading = false;
    });
  },
});
export const {} = issuesSlice.actions;
export default issuesSlice.reducer;
