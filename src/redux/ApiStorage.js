import {
  handleAccessToken,
  handleUser,
  handleRefreshToken,
  handleLanguage,
  handleThemeDark,
  handleBackEndLanguage,
  handleAdminRole,
} from "./AuthReducer";
import { useDispatch, useSelector } from "react-redux";
import { store } from "./store";

const ApiStorage = {
  getAccessToken: async () => {
    const { accessToken } = await store.getState().AuthReducer;
    return accessToken;
  },
  setAccessToken: async (accessToken) => {
    await store.dispatch(handleAccessToken(accessToken));
  },
  getUser: () => {
    const { user } = store.getState().AuthReducer;
    return user;
  },
  setUser: async (user) => {
    await store.dispatch(handleUser(user));
  },
  getRefreshToken: async () => {
    const { refreshToken } = await store.getState().AuthReducer;
    return refreshToken;
  },
  setRefreshToken: async (refreshToken) => {
    await store.dispatch(handleRefreshToken(refreshToken));
  },

  getLanguage: () => {
    const { language } = store.getState().AuthReducer;
    return language;
  },
  setLanguage: async (language) => {
    await store.dispatch(handleLanguage(language));
  },
  getBackEndLanguage: () => {
    const { backEndLanguage } = store.getState().AuthReducer;
    return backEndLanguage;
  },
  setBackEndLanguage: async (backEndLanguage) => {
    await store.dispatch(handleBackEndLanguage(backEndLanguage));
  },
  getAdminRole: () => {
    const { adminRole } = store.getState().AuthReducer;
    return adminRole;
  },
  setAdminRole: async (adminRole) => {
    await store.dispatch(handleAdminRole(adminRole));
  },
};
export default ApiStorage;

export const useAccessToken = () => {
  const dispatch = useDispatch();
  const accessToken = useSelector((state) => state.AuthReducer.accessToken);
  const setAccessToken = (value) => {
    dispatch(handleAccessToken(value));
  };
  return [accessToken, setAccessToken];
};
export const useUser = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.AuthReducer.user);
  const setUser = (value) => {
    dispatch(handleUser(value));
  };
  return [user, setUser];
};
export const useThemeDark = () => {
  const dispatch = useDispatch();
  const themeDark = useSelector((state) => state.AuthReducer.themeDark);
  const setThemeDark = (value) => {
    dispatch(handleThemeDark(value));
  };
  return [themeDark, setThemeDark];
};

export const useLanguage = () => {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.AuthReducer.language);
  const setLanguage = (value) => {
    dispatch(handleLanguage(value));
  };
  return [language, setLanguage];
};

export const useBackEndLanguage = () => {
  const dispatch = useDispatch();
  const backEndLanguage = useSelector(
    (state) => state.AuthReducer.backEndLanguage,
  );
  const setBackEndLanguage = (value) => {
    dispatch(handleBackEndLanguage(value));
  };
  return [backEndLanguage, setBackEndLanguage];
};
