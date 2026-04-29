import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlGETAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper";

const URL_EVENTS_GET = "/events";
const URL_EVENTS_UPDATE = "/events";
const URL_EVENTS_GET_BY_ID = "/events";

const fs = {
  get: async (params) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      URL_EVENTS_GET,
      urlParams
    );
    console.log("result",result)
    return result;
  },

  getById: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlGETAsync(
      URL_EVENTS_GET_BY_ID + "/" + id,
      urlParams
    );
    return result;
  },

  update: async (params, id) => {
    const urlParams = convertObjectToQueryArray(params);
    const result = await fetchFromUrlPUTAsync(
      URL_EVENTS_UPDATE + "/" + id + "/" + "status",
      urlParams
    );

    return result;
  },
};

const loc = {
eventStatus:{
  DRAFT: '1',
  ACTIVE: '2',
  COMPLETED: '3',
  CANCELLED: '4',
},
returnStatusLabel: (status) => {
  switch (status) {
    case loc.eventStatus.DRAFT:
      return 'draft'
    case loc.eventStatus.ACTIVE:
      return 'active'
    case loc.eventStatus.COMPLETED:
      return 'completed'
    case loc.eventStatus.CANCELLED:
      return 'cancelled'
  }
},
}

const EventsActions = Object.assign(fs, loc);
export default EventsActions;
