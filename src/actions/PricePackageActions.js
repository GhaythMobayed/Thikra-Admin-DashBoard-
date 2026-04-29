import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlDELETEAsync, fetchFromUrlGETAsync, fetchFromUrlPOSTAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper";

const URL_PRICE_PACKAGE_CREATE = '/price-package'
const URL_PRICE_PACKAGE_UPDATE = '/price-package'
const URL_PRICE_PACKAGE_GET = '/price-package'
//const URL_PRICE_PACKAGE_LIST = '/price-package/'
//const URL_PRICE_PACKAGE_DELETE = '/price-package/'
const fs = {
    create: async (params) => {
        console.log("start create : ...")
        const urlParams = convertObjectToQueryArray(params)
        console.log(urlParams)
        const result = await fetchFromUrlPOSTAsync(URL_PRICE_PACKAGE_CREATE, urlParams)
        return result
    },
    update: async (params, id) => {
        const urlParams = convertObjectToQueryArray(params);
        console.log(URL_PRICE_PACKAGE_UPDATE + '/' + id);
        const result = await fetchFromUrlPUTAsync(URL_PRICE_PACKAGE_UPDATE + '/' + id, urlParams);
        return result;
    },
    get: async (params) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlGETAsync(URL_PRICE_PACKAGE_GET , urlParams)
        return result
    },
    
}

const loc = {
};

const PricePackageActions = Object.assign(fs, loc);
export default PricePackageActions;
// list: async (params) => {
//     const urlParams = convertObjectToQueryArray(params)
//     const result = await fetchFromUrlGETAsync(URL_INTEREST_LIST, urlParams)
//     return result
// },
// delete: async (id) => {
//     const result = await fetchFromUrlDELETEAsync(URL_INTEREST_DELETE + '/' + id)
//     return result
// }