import axios from "axios";
import ApiStorage from "../redux/ApiStorage";
import UserActions from "../actions/UserActions";



let BASE_URL = import.meta.env.VITE_BASE_URL;

export const getBaseURL = () => {
  return `${BASE_URL}/api/admin`;
};


export const getBaseURLReact = () => {
  return `${import.meta.env.VITE_BASE_URL_REACT}/`;
};

export const getBaseURLMedia = () => {
  return `${getBaseURL()}/media`;
};

const adapter = axios.create({
  baseURL: getBaseURL(),
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 120000,

});

const adapterUpload = axios.create({
  baseURL: getBaseURL(),
  headers: {
    "Content-Type": "multipart/form-data",
    Accept: "application/json",
  },
  timeout: 120000,
});

const adapterMedia = axios.create({
  baseURL: getBaseURLMedia(),
  headers: {
    "Content-Type": "multipart/form-data",
    Accept: "application/json",
  },
  timeout: 120000,
});

export async function UploadFromUrlPOSTAsync(url, Data) {

  try {
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapterUpload.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapterUpload.defaults.headers.common["Authorization"];
    }

    let result = await adapterUpload.post(url, Data);
    return result?.data;
  } catch (error) {
    console.log("error = ", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { success: false, message: error.response?.data?.message || error.message };
  }
}


export async function  fetchFromUrlPOSTAsync(url, parameters = [], checkToken) {

  try {
    let dataPost = {
      // offset: getTimeZone(),
    };
    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }
    let result = await adapter.post(url, dataPost);

    return result?.data;
  } catch (error) {
    console.log("error:", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}



export async function fetchFromUrlPOSTCustomToken(url, parameters = [], customToken) {

  try {
    let dataPost = {
      // offset: getTimeZone(),
    };
    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    let token = customToken;
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }
    let result = await adapter.post(url, dataPost);
    console.log("result", result);

    return result?.data;
  } catch (error) {
    console.log("error:", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}

export async function RefreshTokenAsync(url, parameters = []) {

  try {
    let dataPost = {
      // offset: getTimeZone(),
    };
    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });

    let refreshToken = await ApiStorage.getAccessToken();
    let token = refreshToken?.refreshToken
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }
    let result = await adapter.post(url, dataPost);

    return result?.data;
  } catch (error) {
    console.log("error:", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}


export async function fetchFromUrlPUTAsync(url, parameters = []) {

  try {
    let dataPost = {
      // offset: getTimeZone(),
    };
    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }
    let result = await adapter.put(url, dataPost);
    return result?.data;
  } catch (error) {
    console.log("error = ", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}

export async function fetchFromUrlGETAsync(url, parameters = [], checkToken,withoutLanguage, signal) {
  console.log(url , parameters)
  try {
    let dataPost = {};
    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    if(!withoutLanguage){
    let language = await ApiStorage.getLanguage();
    console.log("language", language);
    dataPost["lang"] = language ?? "en";
    }
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }

    let result = await adapter.get(url, {
      params: dataPost,
      signal: signal
    });
    return result?.data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    console.log("error = ", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}

export async function fetchFromUrlGET_IMAGEAsync(url, parameters = [], checkToken) {

  try {
    let dataPost = {
    };

    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapterMedia.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    } else {
      delete adapterMedia.defaults.headers.common["Authorization"];
    }
    let result = await adapterMedia.get(url, {
      params: dataPost,
      responseType: 'blob'
    });
    return result;
  } catch (error) {
    console.log("error = ", error);
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}



export async function fetchFromUrlPATCHAsync(url, parameters = []) {

  try {
    let dataPost = {
      // offset: getTimeZone(),
    };
    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }
    let result = await adapter.patch(url, dataPost);
    return result?.data;
  } catch (error) {
    console.log("error = ", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}

export async function fetchFromUrlDELETEAsync(url, parameters = []) {
  try {
    let dataPost = {
    };

    parameters.forEach((par) => {
      dataPost[par.key] = par.value;
    });
    let accessToken = await ApiStorage.getAccessToken();
    let token = accessToken?.accessToken
    if (token) {
      adapter.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete adapter.defaults.headers.common["Authorization"];
    }
    let result = await adapter.delete(url, {
      params: dataPost,
    });
    return result?.data;
  } catch (error) {
    console.log("error = ", error);
    if (error.response?.data?.code == -2002) {
      UserActions.localLogOut()
    }
    return { code: error.response?.data?.code, message: error.response?.data?.message || error.message };
  }
}


export function getTimeZone() {
  let offset = new Date().getTimezoneOffset();
  const sign = offset >= 0 ? '-' : '+';
  const result = `${sign} ${Math.abs(offset)}`;
  return result?.data;
}



export default adapter;
