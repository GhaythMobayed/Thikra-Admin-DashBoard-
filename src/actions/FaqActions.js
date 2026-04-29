import { convertObjectToQueryArray } from "../utils"
import { fetchFromUrlDELETEAsync, fetchFromUrlGETAsync, fetchFromUrlPOSTAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper"

const URL_FAQ_CREATE = '/faqs'
const URL_FAQ_UPDATE = '/faqs'
const URL_FAQ_DELETE = '/faqs'
const URL_FAQ_LIST = '/faqs/list'
const URL_FAQ_GET = '/faqs'


const fs = {
    create: async (params) => {
        const urlParams = convertObjectToQueryArray(params);
        const result = await fetchFromUrlPOSTAsync(URL_FAQ_CREATE, urlParams);
        return result;
    },
    list: async (params) => {
        const urlParams = convertObjectToQueryArray(params);
        const result = await fetchFromUrlGETAsync(URL_FAQ_LIST, urlParams);
        return result;
    },
    update: async (params, id) => {
        const urlParams = convertObjectToQueryArray(params);
        const result = await fetchFromUrlPUTAsync(URL_FAQ_UPDATE + '/' + id, urlParams);
        return result;
    },
    delete: async (id) => {
        const result = await fetchFromUrlDELETEAsync(URL_FAQ_DELETE + '/' + id);
        return result;
    },
    get: async (id) => {
        const result = await fetchFromUrlGETAsync(URL_FAQ_GET + '/' + id, );
        return result;
    },
}



const loc = {

};

const FaqActions = Object.assign(fs, loc);

export default FaqActions;