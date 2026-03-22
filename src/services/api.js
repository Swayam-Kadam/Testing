import axios from "axios";
import conf from "@/conf/conf";
import Cookies, { cookieKeys } from "./cookies";

const API_URL = `${conf.APIUrl}`;

class Axios {
  constructor(baseURL) {
    this.axios = axios.create({
      baseURL,
    });
    this.axios.interceptors.request.use(this._requestMiddleware);
    this.axios.interceptors.response.use(
      this._responseMiddleware,
      this._responseErr
    );
  }

  _requestMiddleware = (req) => {
    // Send Bearer token on every request
    const token = Cookies.get(cookieKeys?.TOKEN);
    const autodesk = Cookies.get(cookieKeys?.AUTODESK);

    if (token)
      req.headers.authorization = token.startsWith("Token")
        ? token
        : "Bearer " + token;
    if (autodesk) {
      req.headers["X-Autodesk-Token"] = autodesk;
    }
    return req;
  };

  _responseMiddleware = (response) => {
    if (response?.data?.access) {
      Cookies.set(cookieKeys?.TOKEN, response.data?.access);
    }
    if (response?.data?.refresh) {
      Cookies.set(cookieKeys?.REFRESH_TOKEN, response?.data?.refresh);
    }
    if (response?.data?.access_token) {
      Cookies.set(cookieKeys?.AUTODESK, response?.data?.access_token);
    }
    if (response?.data?.refresh_token) {
      Cookies.set(cookieKeys?.AUTODESK_REFRESH, response?.data?.refresh_token);
    }
    return response;
  };

  _responseErr = (error) => {
    if (error?.response?.status === 401) {
      Cookies.remove(cookieKeys.TOKEN);
      Cookies.clear();
      window.location.reload();
    }
    return Promise.reject(error);
  };
}

const axiosReact = new Axios(API_URL).axios;
export { axiosReact };
