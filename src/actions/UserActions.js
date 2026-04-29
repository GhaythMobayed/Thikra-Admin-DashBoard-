import ApiStorage from "../redux/ApiStorage";
import LanguagesActions from "./LanguagesActions";
import {
  fetchFromUrlDELETEAsync,
  fetchFromUrlGETAsync,
  fetchFromUrlPOSTAsync,
  fetchFromUrlPUTAsync,
  RefreshTokenAsync,
} from "../utils/UrlHelper";
import { convertObjectToQueryArray } from "../utils";

const URL_LOGIN = "/auth/login";
const URL_CREATE = "/auth/create";
const URL_UPDATE = "/auth/updateProfile";
const URL_PASSWORD_CHANGE = "/auth/changePassword";
const URL_REFRESH_TOKEN = "/auth/refreshToken";
const URL_ADMINS_LIST = "/auth/list";
const URL_ADMIN_DELETE = "/auth";
const URL_ADMIN_UPDATE = "/auth/:id";
const URL_PROFILE = "/auth/profile";
const URL_PERMISSIONS = "/auth/permissions";
const fs = {
  createUser: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPOSTAsync(URL_CREATE, urlParams);
    return result;
  },

  updateUser: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(URL_UPDATE, urlParams);
    if (result?.success && result.data) {
      await ApiStorage.setUser(result?.data);
    }
    return result;
  },

  updateAdmin: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(
      URL_ADMIN_UPDATE.replace(":id", id),
      urlParams,
    );
    return result;
  },

  changePassword: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(URL_PASSWORD_CHANGE, urlParams);
    return result;
  },

  list: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = fetchFromUrlGETAsync(URL_ADMINS_LIST, urlParams);
    return result;
  },

  getProfile: async () => {
    const result = await fetchFromUrlGETAsync(URL_PROFILE);
    return result;
  },

  getPermissions: async () => {
    const result = await fetchFromUrlGETAsync(URL_PERMISSIONS);
    return result;
  },

  delete: async (id) => {
    const result = fetchFromUrlDELETEAsync(URL_ADMIN_DELETE + "/" + id);
    return result;
  },
  
  login: async (emailOrUsername, password) => {
    const urlParams = [
      { key: "emailOrUsername", value: emailOrUsername },
      { key: "password", value: password },
    ];

    const result = await fetchFromUrlPOSTAsync(URL_LOGIN, urlParams);

    if (result?.success && result?.data?.token?.accessToken) {
      // 1️⃣ Save token first
      await ApiStorage.setAccessToken(result?.data?.token || "");
      await ApiStorage.setRefreshToken(result?.data?.token || "");
      await ApiStorage.setUser(result?.data?.user);

      // 2️⃣ Fetch permissions safely AFTER token is set
      const permissionsResult = await fs.getPermissions();

      if (permissionsResult?.success && permissionsResult?.data) {
        await ApiStorage.setAdminRole({
          ...result?.data?.role,
           permissions: permissionsResult.data.permissions,
        });
      } else {
        // If permissions fail → logout immediately
        await fs.localLogOut();
        return {
          success: false,
          message: "Failed to load permissions",
        };
      }

      // 3️⃣ Load languages (optional)
      try {
        await LanguagesActions.getLanguages();
      } catch (error) {
        console.warn("Failed to fetch languages:", error);
      }
    }

    return result;
  },

  refreshToken: async () => {
    const urlParams = [];
    const result = await RefreshTokenAsync(URL_REFRESH_TOKEN, urlParams);
    if (result?.success && result?.data?.token?.accessToken) {
      await ApiStorage.setAccessToken(result?.data?.token || "");
      await ApiStorage.setRefreshToken(result?.data?.token || "");
      if (result?.data?.role) {
        await ApiStorage.setAdminRole(result?.data?.role);
      }
    }

    return result;
  },

  logout: async () => {
    const urlParams = [];
    // const result = await fetchFromUrlPOSTAsync(URL_LOGOUT, urlParams);
    // Clear stored tokens and user data on logout
    try {
      await ApiStorage.setAccessToken("");
      await ApiStorage.setUser(null);
      await ApiStorage.setRefreshToken("");
      await ApiStorage.setAdminRole(null);
      return { success: true };
    } catch (error) {
      return { success: false, error: error };
    }
  },

  localLogOut: async () => {
    // Clear stored tokens and user data on logout without API call
    await ApiStorage.setAccessToken("");
    await ApiStorage.setUser(null);
    await ApiStorage.setRefreshToken("");
    await ApiStorage.setAdminRole(null);
    return { success: true };
  },
};

const loc = {};

const UserActions = Object.assign(fs, loc);

export default UserActions;
