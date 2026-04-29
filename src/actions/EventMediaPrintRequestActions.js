import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlGETAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper";

const URL_EVENT_MEDIA_PRINT_REQUEST_GET = "/event-media-print-request";
const URL_EVENT_MEDIA_PRINT_REQUEST_GET_BY_ID = "/event-media-print-request";
const URL_EVENT_MEDIA_PRINT_REQUEST_UPDATE_STATUS = "/event-media-print-request";

const fs = {
  get: async (params) => {
    console.log(params)
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      URL_EVENT_MEDIA_PRINT_REQUEST_GET,
      urlParams
    );
    return result;
  },

  getById: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      URL_EVENT_MEDIA_PRINT_REQUEST_GET_BY_ID + "/" + id,
      urlParams
    );
    return result;
  },
  
  updateStatus: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(
      URL_EVENT_MEDIA_PRINT_REQUEST_UPDATE_STATUS + "/" + id + "/" + "status",
      urlParams
    );

    return result;
  },
};

const loc = {

  
    
};

const EventMediaPrintRequestActions = Object.assign(fs, loc);
export default EventMediaPrintRequestActions;
