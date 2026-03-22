import { axiosReact } from "@/services/api";
import {
  GET_ACCESS_TOKEN_AUTODESK,
  GET_ACCOUNTS_BY_REGION,
  GET_ALL_PROJECTS_BY_ACCOUNT,
  GET_REGIONS,
  GET_SYNC_DATA,
  FETCH_ISSUE_CATEGORY_AND_TYPE
} from "@/services/url";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const dashboardState = {
  loading: false,
  regionListLoading: false,
  regionList: [],
  region: null,
  accountListLoading: false,
  accountList: [],
  account: null,
  projectListLoading: false,
  projectList: [],
  project: null,
  issueCategoryList: [],  // Add this
  issueTypeList: [],      // Add this
  issueCategoryLoading: false, // Add this
};

export const getAccessTokenAutodesk = createAsyncThunk(
  `authentication/getAccessTokenAutodesk`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(
        `${GET_ACCESS_TOKEN_AUTODESK}?code=${payload}`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const getSyncData = createAsyncThunk(
  `authentication/getSyncData`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(GET_SYNC_DATA);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const getAllRegion = createAsyncThunk(
  `authentication/getAllRegion`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(GET_REGIONS);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const getAllAccountByRegion = createAsyncThunk(
  `authentication/getAllAccountByRegion`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(
        `${GET_ACCOUNTS_BY_REGION}?region=${payload}`
      );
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

export const getAllProjectsByAccount = createAsyncThunk(
  `authentication/getAllProjectsByAccount`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(
        `${GET_ALL_PROJECTS_BY_ACCOUNT}?account_id=${payload}`
      );
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);
const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: dashboardState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setRegion: (state, action) => {
      state.region = action.payload;
    },
    setAccount: (state, action) => {
      state.account = action.payload;
    },
    setAccountList: (state, action) => {
      state.accountList = action.payload;
    },
    setProject: (state, action) => {
      state.project = action.payload;
    },
    setProjectList: (state, action) => {
      state.projectList = action.payload;
    },
     setIssueCategoryList: (state, action) => {  // Add this
      state.issueCategoryList = action.payload;
    },
    setIssueTypeList: (state, action) => {      // Add this
      state.issueTypeList = action.payload;
    },
    clearIssueCategoryAndType: (state) => {     // Add this
      state.issueCategoryList = [];
      state.issueTypeList = [];
    },
  },
  extraReducers: (builder) => {
    //Get All Region
    builder.addCase(getAllRegion.pending, (state) => {
      state.regionListLoading = true;
      state.regionList = [];
    });
    builder.addCase(getAllRegion.fulfilled, (state, action) => {
      state.regionListLoading = false;
      const regions =
        action.payload.data?.regions?.map((item) => ({
          value: item,
          label: item,
        })) || [];
      state.regionList = regions;
    });
    builder.addCase(getAllRegion.rejected, (state) => {
      state.regionListLoading = false;
      state.regionList = [];
    });
    // Get All Account By Region
    builder.addCase(getAllAccountByRegion.pending, (state) => {
      state.accountListLoading = true;
      state.accountList = [];
    });
    builder.addCase(getAllAccountByRegion.fulfilled, (state, action) => {
      state.accountListLoading = false;
      const accounts =
        action.payload.data?.map((item) => ({
          value: item?.id,
          label: item?.name,
        })) || [];
      state.accountList = accounts;
    });
    builder.addCase(getAllAccountByRegion.rejected, (state) => {
      state.accountListLoading = false;
      state.accountList = [];
    });

    // Get All Projects By Account
    builder.addCase(getAllProjectsByAccount.pending, (state) => {
      state.projectListLoading = true;
      state.projectList = [];
    });
    builder.addCase(getAllProjectsByAccount.fulfilled, (state, action) => {
      state.projectListLoading = false;
      const projects =
        action.payload.data?.map((item) => ({
          value: item?.project_id,
          label: item?.project_name,
          ...item,
        })) || [];
      state.projectList = projects;
    });
    builder.addCase(getAllProjectsByAccount.rejected, (state) => {
      state.projectListLoading = false;
      state.projectList = [];
    });

    // Add cases for fetchIssueCategoryAndType
    builder.addCase(fetchIssueCategoryAndType.pending, (state) => {
      state.issueCategoryLoading = true;
      state.issueCategoryList = [];
      state.issueTypeList = [];
    });
    builder.addCase(fetchIssueCategoryAndType.fulfilled, (state, action) => {
      state.issueCategoryLoading = false;
      const categoryData = action?.payload?.data;
      
      if (categoryData?.length > 0) {
        state.issueCategoryList = categoryData.map((item) => ({
          ...item,
          value: item?.id,
          label: item?.title,
          issuetype: item?.issuetype?.map((i) => ({
            ...i,
            value: i?.id,
            label: i?.title,
          })),
        }));
      } else {
        state.issueCategoryList = [];
      }
      state.issueTypeList = []; // Reset issue types
    });
    builder.addCase(fetchIssueCategoryAndType.rejected, (state) => {
      state.issueCategoryLoading = false;
      state.issueCategoryList = [];
      state.issueTypeList = [];
    });

  },
});

export const {
  setLoading,
  setRegion,
  setAccount,
  setAccountList,
  setProject,
  setProjectList,

  setDashboardLoading, 
  setIssueCategoryList, 
  setIssueTypeList, 
  clearIssueCategoryAndType 
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
