import type { AxiosResponse } from "axios";
import axios from "axios";

const AxiosGlobalConfig = () => {
  const redirectToLogin = () => {
    // if (window?.location?.pathname !== RouteNames.login) {
    //   removeLocalStorage(JWT);
    //   window.location.href = RouteNames.login;
    // }
  };

  function handleSuccess(response: AxiosResponse) {
    return response.data;
  }

  function handleError(error: Record<string, any>) {
    switch (error?.response?.status) {
      case 401:
        return redirectToLogin();
      default:
        return { ...error?.response?.data, status: error?.response?.status };
    }
  }

  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BE_URL,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });

  instance.interceptors.request.use((config) => {
    const token = "";
    if (token && config.headers) {
      config.headers.Authorization = `${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(handleSuccess, handleError);

  return instance;
};

const axiosInstance = AxiosGlobalConfig();
export default axiosInstance;
