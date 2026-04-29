import ApiStorage from "../redux/ApiStorage";
import { convertObjectToQueryArray } from "../utils";
import {
  fetchFromUrlDELETEAsync,
  fetchFromUrlGETAsync,
  fetchFromUrlPOSTAsync,
  fetchFromUrlPUTAsync,

} from "../utils/UrlHelper";

const URL_GET_LANGUAGES = "/languages";
const URL_CREATE_LANGUAGES = "/languages";
const URL_UPDATE_LANGUAGES = "/languages";
const URL_DELETE_LANGUAGES = "/languages";
const URL_LIST_LANGUAGES = "/languages/list";

const fs = {
  getLanguages: async () => {
    const urlParams = [
    ];
    const result = await fetchFromUrlGETAsync(URL_GET_LANGUAGES, urlParams);
    if (result?.success) {
      await ApiStorage.setBackEndLanguage(result?.data);
    }
  },
  create: async (params) => {
    const urlParams = convertObjectToQueryArray(params)
    const result = await fetchFromUrlPOSTAsync(URL_CREATE_LANGUAGES, urlParams);
    return result;
  },
  update: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params)
    const result = await fetchFromUrlPUTAsync(URL_UPDATE_LANGUAGES + '/' + id, urlParams);
    return result;
  },
  list: async (params) => {
    const urlParams = convertObjectToQueryArray(params)
    const result = await fetchFromUrlGETAsync(URL_LIST_LANGUAGES, urlParams);
    return result;
  },
  delete: async (id) => {
    const result = await fetchFromUrlDELETEAsync(URL_DELETE_LANGUAGES + '/' + id);
    return result;
  },

}


const loc = {

};

const LanguagesActions = Object.assign(fs, loc);

export default LanguagesActions;