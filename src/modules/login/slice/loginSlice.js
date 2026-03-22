import { toast } from "react-toastify";
import Cookies, { cookieKeys } from "@/services/cookies";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { somethingWentWrong } from "@/constants/SchemaValidation";
import { axiosReact } from "@/services/api";
import {
  FORGOT_PASSWORD,
  GET_USER_PROFILE,
  LOGIN,
  SIGNUP,
  UPDATE_PROFILE,
  VERIFY_RESET_PASSWORD,
} from "@/services/url";

const token = Cookies.get(cookieKeys?.TOKEN);
const user = Cookies.get(cookieKeys?.USER);

export const getLogin = createAsyncThunk(
  `authentication/LoginThunk`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(LOGIN, payload);
      if (response?.status === 200) {
        Cookies.set(cookieKeys?.USER, response?.data?.user);
        return response.data;
      }
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);
export const postSignup = createAsyncThunk(
  `authentication/postSignup`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(SIGNUP, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);
export const postResetPassword = createAsyncThunk(
  `authentication/postResetPassword`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(FORGOT_PASSWORD, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);
export const postVerifyResetPassword = createAsyncThunk(
  `authentication/postVerifyResetPassword`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.post(VERIFY_RESET_PASSWORD, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);
export const getUserProfile = createAsyncThunk(
  `authentication/getUserProfile`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.get(GET_USER_PROFILE);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

export const updateProfile = createAsyncThunk(
  `authentication/updateProfile`,
  async (payload, thunkAPI) => {
    try {
      const response = await axiosReact.patch(UPDATE_PROFILE, payload);
      return response;
    } catch (err) {
      toast.error(err?.response?.data?.error || somethingWentWrong);
      return thunkAPI.rejectWithValue(err?.response?.data?.statusCode);
    }
  }
);

const loginState = {
  isAuth: !!token,
  token: token ? token : "",
  pageLoader: false,
  userDetail: user,
  userProfile: null,
  userProfileLoading: false,
};

const loginSlice = createSlice({
  name: "login",
  initialState: loginState,
  reducers: {
    setPageLoader: (state, action) => {
      state.pageLoader = action.payload;
    },
    logout: (state) => {
      state.isAuth = false;
      state.token = "";
      state.pageLoader = false;
    },
  },
  extraReducers: (builder) => {
    //login
    builder.addCase(getLogin.pending, (state) => {
      state.loading = true;
      state.isAuth = false;
    });
    builder.addCase(getLogin.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuth = true;
      state.userDetail = action.payload?.user;
    });
    builder.addCase(getLogin.rejected, (state) => {
      state.loading = false;
      state.isAuth = false;
    });
    //getUserProfile
    builder.addCase(getUserProfile.pending, (state) => {
      state.userProfile = null;
      state.userProfileLoading = true;
    });
    builder.addCase(getUserProfile.fulfilled, (state, action) => {
      state.userProfile = action.payload.data;
      state.userProfileLoading = false;
    });
    builder.addCase(getUserProfile.rejected, (state) => {
      state.userProfile = null;
      state.userProfileLoading = false;
    });
  },
});
export const { setPageLoader, logout } = loginSlice.actions;
export default loginSlice.reducer;
