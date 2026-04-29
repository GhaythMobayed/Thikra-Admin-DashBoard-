import { convertObjectToQueryArray } from "../utils";
import { fetchFromUrlGETAsync, fetchFromUrlPUTAsync } from "../utils/UrlHelper";
const URL_TICKETS_LIST = '/tickets'
const URL_TICKETS_UPDATE = '/tickets'
const fs = {
    list: async (params) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlGETAsync(URL_TICKETS_LIST, urlParams)
        return result
    },
    update: async (params, id) => {
        const urlParams = convertObjectToQueryArray(params)
        const result = await fetchFromUrlPUTAsync(URL_TICKETS_UPDATE + '/' + id, urlParams)
        return result
    },
}

const loc = {

    status: {
        OPEN: '1',
        IN_PROGRESS: '2',
        CLOSED: '3',
    },
    type: {
        SUGGESTION: '1',
        COMPLAINT: '2',
        INQUIRY: '3',
    },
    issueType: {
        MISSING_ITEM: '1',
        WRONG_ITEM: '2',
        LATE_DELIVERY: '3',
        POOR_PACKING: '4',
        WRONG_PRICE: '5',
        OTHER: '6',
    },
    returnStatusLabel: (t, status) => {
        switch (status) {
            case loc.status.OPEN:
                return t('tickets.open');
            case loc.status.IN_PROGRESS:
                return t('tickets.inProgress');
            case loc.status.CLOSED:
                return t('tickets.closed');
            default:
                return '';
        }
    },
    returnStatusColor: (t, status) => {
        switch (status) {
            case loc.status.OPEN:
                return 'green';
            case loc.status.IN_PROGRESS:
                return 'orange';
            case loc.status.CLOSED:
                return 'red';
            default:
                return 'default';
        }
    },

    returnTypeLabel: (t, type) => {
        switch (type) {
            case loc.type.SUGGESTION:
                return t('tickets.suggestion');
            case loc.type.COMPLAINT:
                return t('tickets.complaint');
            case loc.type.INQUIRY:
                return t('tickets.inquiry');
        }
    },
    returnTypeColor: (t, type) => {
        switch (type) {
            case loc.type.SUGGESTION:
                return '#1fbf75';
            case loc.type.COMPLAINT:
                return '#eb5757';
            case loc.type.INQUIRY:
                return '#fc8019';
            default:
                return '';
        }
    },
    returnIssueTypeLabel: (t, issueType) => {
        switch (issueType) {
            case loc.issueType.MISSING_ITEM:
                return t('tickets.missingItem');
            case loc.issueType.WRONG_ITEM:
                return t('tickets.wrongItem');
            case loc.issueType.LATE_DELIVERY:
                return t('tickets.lateDelivery');
            case loc.issueType.POOR_PACKING:
                return t('tickets.poorPacking');
            case loc.issueType.WRONG_PRICE:
                return t('tickets.wrongPrice');
            case loc.issueType.OTHER:
                return t('tickets.other');
            default:
                return '';
        }
    },

};

const TicketsActions = Object.assign(fs, loc);

export default TicketsActions;