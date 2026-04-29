import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlGETAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper";

const URL_PAYMENTS_GET = "/payments";
const URL_PAYMENTS_GET_BY_ID = "/payments";

const fs = {
  get: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(URL_PAYMENTS_GET, urlParams);
    console.log("oayments result", result);
    return result;
  },

  getById: async (id ,params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      URL_PAYMENTS_GET_BY_ID + "/" + id,
      urlParams
    );
    return result;
  },
};

const loc = {
  eventStatus: {
    DRAFT: "1",
    ACTIVE: "2",
    COMPLETED: "3",
    CANCELLED: "4",
  },
  returnStatusLabel: (status) => {
    switch (status) {
      case loc.eventStatus.DRAFT:
        return "draft";
      case loc.eventStatus.ACTIVE:
        return "active";
      case loc.eventStatus.COMPLETED:
        return "completed";
      case loc.eventStatus.CANCELLED:
        return "cancelled";
    }
  },
};

const PaymentActions = Object.assign(fs, loc);
export default PaymentActions;
