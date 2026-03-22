import { somethingWentWrong } from "@/constants/SchemaValidation";
import { axiosReact } from "@/services/api";
import {
  FETCH_ESCALATION_LEVEL,
  FETCH_ISSUE_CATEGORY_AND_TYPE,
} from "@/services/url";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const fetchEsclationLevels = createAsyncThunk(
  `escalationLevel/fetchEsclationLevels`,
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
      const response = await axiosReact.get(FETCH_ESCALATION_LEVEL + `?${params.toString()}`);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);
export const fetchIssueCategoryAndType = createAsyncThunk(
  `escalationLevel/fetchIssueCategoryAndType`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(
        FETCH_ISSUE_CATEGORY_AND_TYPE + `${payload}/`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const addEscalation = createAsyncThunk(
  `escalationLevel/addEscalation`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(FETCH_ESCALATION_LEVEL, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const updateEscalation = createAsyncThunk(
  `escalationLevel/updateEscalation`,
  async(payload,thunkAPI)=>{
    try {
      const response = await axiosReact.put(FETCH_ESCALATION_LEVEL + `${payload.id}/`, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
)

export const fetchSpecificEsclationLevels = createAsyncThunk(
  `escalationLevel/fetchSpecificEsclationLevels`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(FETCH_ESCALATION_LEVEL + `${payload}/`);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

const escalationState = {
  escalationListLoading: false,
  escalationList: [],
  issueCategoryList: [],
  issueCategoryListLoading: false,
  specificescalation:[],
  specificescalationLoading:false
};
const escalationSlice = createSlice({
  name: "escalationLevel",
  initialState: escalationState,
  reducers: {},
  extraReducers: (builder) => {
    //fetch issues
    builder.addCase(fetchEsclationLevels.pending, (state) => {
      state.escalationList = [];
      state.escalationListLoading = true;
    });
    builder.addCase(fetchEsclationLevels.fulfilled, (state, action) => {
      state.escalationList = action.payload.data;
      state.escalationListLoading = false;
    });
    builder.addCase(fetchEsclationLevels.rejected, (state) => {
      state.escalationList = [];
      state.escalationListLoading = false;
    });
    //fetchIssueCategoryAndType
    builder.addCase(fetchIssueCategoryAndType.pending, (state) => {
      state.issueCategoryList = [];
      state.issueCategoryListLoading = true;
    });
    builder.addCase(fetchIssueCategoryAndType.fulfilled, (state, action) => {
      state.issueCategoryList = action.payload.data;
      state.issueCategoryListLoading = false;
    });
    builder.addCase(fetchIssueCategoryAndType.rejected, (state) => {
      state.issueCategoryList = [];
      state.issueCategoryListLoading = false;
    });
    //fetch Specific issue
    builder.addCase(fetchSpecificEsclationLevels.pending, (state) => {
      state.specificescalation = [];
      state.specificescalationLoading = true;
    });
    builder.addCase(fetchSpecificEsclationLevels.fulfilled, (state, action) => {
      state.specificescalation = action.payload.data;
      state.specificescalationLoading = false;
    });
    builder.addCase(fetchSpecificEsclationLevels.rejected, (state) => {
      state.specificescalation = [];
      state.specificescalationLoading = false;
    });
  },
});
export const {} = escalationSlice.actions;
export default escalationSlice.reducer;
