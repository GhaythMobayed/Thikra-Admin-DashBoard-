import { notification } from "antd";
import { convertObjectToQueryArray } from "../utils";
import {
  fetchFromUrlDELETEAsync,
  fetchFromUrlGETAsync,
  fetchFromUrlPOSTAsync,
  fetchFromUrlPUTAsync,
} from "../utils/UrlHelper";

const URL_NOTIFICATION_GET_LIST = "/notification-campaigns/list";
const URL_NOTIFICATION_UPDATE = "/notification-campaigns";
const URL_NOTIFICATION_CREATE = "/notification-campaigns";
const URL_NOTIFICATION_DELETE = "/notification-campaigns";
const URL_NOTIFICATION_GET_DETAILS = "/notification-campaigns";
const URL_NOTIFICATION_SEND = "/notification-campaigns";
const URL_NOTIFICATION_ARCHIVE= "/notification-campaigns";
const URL_NOTIFICATION_CANCEL= "/notification-campaigns";

const fs = {
  getList: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    console.log(urlParams)
    const result = await fetchFromUrlGETAsync(
      URL_NOTIFICATION_GET_LIST,
      urlParams,
    );
    return result;
  },

  getDetails :async (id)=>{
    console.log("start getting details : ...");
    const result = await fetchFromUrlGETAsync(
      URL_NOTIFICATION_GET_DETAILS + "/" + id,
    );
    console.log(result)
    return result; 
    
  },

  update: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    console.log(URL_NOTIFICATION_UPDATE + "/" + id);
    const result = await fetchFromUrlPUTAsync(
      URL_NOTIFICATION_UPDATE + "/" + id ,
      urlParams,
    );
    return result;
  },

  create: async (params) => {
    console.log("start create : ...");
    const urlParams = convertObjectToQueryArray(params);
    console.log(urlParams);
    const result = await fetchFromUrlPOSTAsync(
      URL_NOTIFICATION_CREATE,
      urlParams,
    );
    return result;
  },

  delete : async (id) => {
    console.log("start delete : ...");
    const result = await fetchFromUrlDELETEAsync(
      URL_NOTIFICATION_DELETE + "/" + id,
    );
    return result; 
  },


  send: async (id) => {
    console.log("start sending : ...");
    const result = await fetchFromUrlPOSTAsync(
      URL_NOTIFICATION_SEND + "/" + id +"/" +"send",
    );
    return result; 
    
  },
  archive: async (id) => {
    console.log("start archiving : ...");
    const result = await fetchFromUrlPOSTAsync(
      URL_NOTIFICATION_ARCHIVE + "/" + id +"/" +"archive",
    );
    return result; 
    
  },
  cancel: async (id) => {
    console.log("start cancelling : ...");
    const result = await fetchFromUrlPOSTAsync(
      URL_NOTIFICATION_CANCEL + "/" + id +"/" +"cancel",
    );
    return result; 
    
  },
  
};

const loc = {};

const NotificationCampaignsActions = Object.assign(fs, loc);
export default NotificationCampaignsActions;
