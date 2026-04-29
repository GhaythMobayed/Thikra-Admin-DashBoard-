import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlDELETEAsync, fetchFromUrlGETAsync, fetchFromUrlPOSTAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper";

const URL_INTEREST_CREATE = '/interests'
const URL_INTEREST_UPDATE = '/interests'
const URL_INTEREST_GET = '/interests'
const URL_INTEREST_LIST = '/interests/list'
const URL_INTEREST_DELETE = '/interests'

const fs = {

    create: async (params) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlPOSTAsync(URL_INTEREST_CREATE, urlParams)
        return result
    },
    list: async (params) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlGETAsync(URL_INTEREST_LIST, urlParams)
        return result
    },
    update: async (params, id) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlPUTAsync(URL_INTEREST_UPDATE + '/' + id, urlParams)
        return result
    },
    get: async (id) => {
        const result = await fetchFromUrlGETAsync(URL_INTEREST_GET + '/' + id)
        return result
    },

    delete: async (id,params) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlDELETEAsync(URL_INTEREST_DELETE + '/' + id ,urlParams)
        return result
    }

}



const loc = {

};

const InterestsActions = Object.assign(fs, loc);

export default InterestsActions;