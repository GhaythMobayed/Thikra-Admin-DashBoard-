import { convertObjectToQueryArray } from "../utils";
import {
  fetchFromUrlGETAsync,
  fetchFromUrlPOSTAsync,
  fetchFromUrlPUTAsync,
} from "../utils/UrlHelper";

const URL_WITHDRAW_REQUEST_GET = "/withdraw-requests";
const URL_WITHDRAW_REQUEST_GET_BY_ID = "/withdraw-requests";
const URL_WITHDRAW_REQUEST_UPDATE = "/withdraw-requests";

const wr = {
  // Get all withdraw requests
  get: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      URL_WITHDRAW_REQUEST_GET,
      urlParams
    );
    return result;
  },

  // Get a withdraw request by ID
  getById: async (id, params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      `${URL_WITHDRAW_REQUEST_GET_BY_ID}/${id}`,
      urlParams
    );
    return result;
  },

  // Create a new withdraw request
  update: async (params , id) => {
    console.log("hi")
    const urlParams= convertObjectToQueryArray(params)
    const result = await fetchFromUrlPUTAsync(
      `${URL_WITHDRAW_REQUEST_UPDATE}/${id}`,
      urlParams
    );
    return result;
  },
};

const loc = {
  withdrawRequestStatus: {
    ACTIVE: "1",
    INACTIVE: "2",
  },
  returnStatusLabel: (status) => {
    switch (status) {
      case loc.withdrawRequestStatus.ACTIVE:
        return "active";
      case loc.withdrawRequestStatus.INACTIVE:
        return "Inactive";
    }
  },
};

const WithdrawRequestsActions = Object.assign(wr, loc);
export default WithdrawRequestsActions;
