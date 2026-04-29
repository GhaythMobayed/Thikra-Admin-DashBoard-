import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlGETAsync } from "../utils/UrlHelper";

const URL_CLIENTS_LIST = '/clients/list'

const fs = {

    list: async (params) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlGETAsync(URL_CLIENTS_LIST, urlParams)
        return result
    }
}




const loc = {

};

const ClientsActions = Object.assign(fs, loc);

export default ClientsActions;