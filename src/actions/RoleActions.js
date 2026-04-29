import ApiStorage from "../redux/ApiStorage";
import { convertObjectToQueryArray } from "../utils";
import {
  fetchFromUrlGETAsync,
  fetchFromUrlPOSTAsync,
  fetchFromUrlPUTAsync,
} from "../utils/UrlHelper";

const URL_ROLE_CREATE = "/roles";
const URL_ROLE_UPDATE = "/roles";
const URL_ROLE_LIST = "/roles/list";
const URL_ROLE_GET = "/roles";
const URL_ROLE_CHANGE_STATUS = "/roles/:id/change-status";
const URL_PERMISSIONS = "/roles/permissions";

const fs = {
  create: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPOSTAsync(URL_ROLE_CREATE, urlParams);
    return result;
  },
  list: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(URL_ROLE_LIST, urlParams);
    return result;
  },
  listPermissions: async () => {
    const result = await fetchFromUrlGETAsync(URL_PERMISSIONS);
    return result;
  },
  update: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(
      URL_ROLE_UPDATE + "/" + id,
      urlParams,
    );
    return result;
  },
  changeStatus: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(
      URL_ROLE_CHANGE_STATUS.replace(":id", id),
      urlParams,
    );
    return result;
  },
  get: async (id) => {
    const result = await fetchFromUrlGETAsync(URL_ROLE_GET + "/" + id);
    return result;
  },
};

const loc = {
  PERMISSIONS: {
    ADMIN: {
      LIST: "admin.list",
      CREATE: "admin.create",
      DELETE: "admin.delete",
      UPDATE: "admin.update",
    },

    ROLE: {
      LIST: "role.list",
      CREATE: "role.create",
      UPDATE: "role.update",
      CHANGE_STATUS: "role.change_status",
    },

    CLIENT: {
      LIST: "client.list",
    },

    INVOICE: {
      LIST: "invoice.list",
    },

    TICKET: {
      LIST: "ticket.list",
      UPDATE: "ticket.update",
    },

    FAQ: {
      LIST: "faq.list",
      GET: "faq.get",
      CREATE: "faq.create",
      UPDATE: "faq.update",
      DELETE: "faq.delete",
    },

    INTEREST: {
      LIST: "interest.list",
      CREATE: "interest.create",
      UPDATE: "interest.update",
      DELETE: "interest.delete",
    },

    PRICE_PACKAGE: {
      LIST: "price_package.list",
      GET: "price_package.get",
      CREATE: "price_package.create",
      UPDATE: "price_package.update",
      DELETE: "price_package.delete",
    },

    EVENT: {
      LIST: "event.list",
      GET: "event.get",
      CHANGE_STATUS: "event.change_status",
    },

    PAYMENT: {
      LIST: "payment.list",
      GET: "payment.get",
      CHANGE_STATUS: "payment.change_status",
    },

    WITHDRAW_REQUEST: {
      LIST: "withdraw_request.list",
      GET: "withdraw_request.get",
      CHANGE_STATUS: "withdraw_request.change_status",
    },

    EVENT_MEDIA_PRINT_REQUEST: {
      LIST: "event_media_print_request.list",
      GET: "event_media_print_request.get",
      UPDATE: "event_media_print_request.update",
      CHANGE_STATUS: "event_media_print_request.change_status",
    },

    NOTIFICATION_CAMPAIGN: {
      LIST: "notification_campaign.list",
      GET: "notification_campaign.get",
      CREATE: "notification_campaign.create",
      UPDATE: "notification_campaign.update",
      DELETE: "notification_campaign.delete",
      SEND: "notification_campaign.send",
    },
  },

  getIfUserHavePermission: (permission) => {
    console.log("Checking permission:", permission);
    console.log("Stored role:", ApiStorage.getAdminRole());
    let userPermissions = ApiStorage.getAdminRole()?.permissions;

    if (
      userPermissions &&
      typeof userPermissions === "object" &&
      Object.keys(userPermissions).length > 0
    ) {
      console.log("it is check ")
      return userPermissions[permission] || false;
    } else {
      return true;
    }
  },
};

const RoleActions = Object.assign(fs, loc);

export default RoleActions;
