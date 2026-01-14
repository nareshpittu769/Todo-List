import axios from "axios";
import {
  setAccessToken,
  getAccessToken,
  clearAccessToken,
} from "../utils/tokenStore";
// This is not a component so we "cant use the HOOKS" inside this file, so for storeing token we used tokenStore file.
import http from "./httpClient";

console.log("Interceptor file loaded");

http.interceptors.request.use(
  (config) => {
    // config has URL, METHOD, HEADERS
    const token = getAccessToken();
    console.log("Access Token from interceptor", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error) // we need to return promise because these are async operations which goes to server
);

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.reslove(token);
    }
  });

  failedQueue = [];
};

http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config; // in error config all the details of req is present i.e headers, methods, URL, body etc

    if (error.response?.status !== 401) {
      return Promise.reject(error); // if not 401 error then pass it to front end as it is..
    }

    if (originalRequest._retry) {
      return Promise.reject(error); // Always return Promise to
    }

    // Without _retry flag sloves

    // 1. User calls profile api
    // 2. token expired --> backend returns 401
    // 3. Interceptor calls refresh token api
    // 4. Refresh fails (401) again
    // 5. interceptor sees agin 401
    // 6. Tries refresh agin
    // 7. Again fails
    // 8. INFINATE lOOP
    // 9. Browser keeps firing requests --> page freezes / reloads

    // -->>>>> So thats why "_retry flag" we use to stop infinate loop.

    originalRequest._retry = true; // if 401 error then make a retry ones.

    // if refresh already in progress, queue request for all other requests which are pending refresh
    if (isRefreshing) {
      return new Promise((reslove, reject) => {
        failedQueue.push({ reslove, reject });
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;

        return http(originalRequest);
      });
    }

    isRefreshing = true;

    try {
      //call refresh API

      const res = await axios.post(
        "http://localhost:8000/api/v1/auth/refresh",
        {},
        { withCredentials: true }
      );
      // use New axios post request, http has interceptors already

      const newToken = res.data.accessToken;

      setAccessToken(newToken);
      http.defaults.headers.Authorization = `Bearer ${newToken}`;

      //retry all queued requests with newToken
      processQueue(null, newToken);

      return http(originalRequest); // retry original request as it is.
    } catch (refreshError) {
      // if this blocks executes means, something happen while refreshing token

      processQueue(refreshError, null); // stop all the queud requests and throw error
      clearAccessToken();
      delete http.defaults.headers.common.Authorization;

      axios.get(
        "http://localhost:8000/api/v1/auth/logout",
        {},
        { withCredentials: true }
      );

    //   window.location.href = "/login"; NEVER DO NAVIGATION IN INTERCEPTORS. this will trigger infinate loop. Navigation done by UI component.

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);
