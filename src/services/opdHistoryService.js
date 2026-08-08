import api from "../api/axios";

const BASE_URL = "/opd/history";

const OPDHistoryService = {
    async getHistory(params = {}) {
        const response = await api.get(BASE_URL, {
            params,
        });

        return response.data;
    },

    async getToday() {
        const response = await api.get(BASE_URL, {
            params: {
                period: "today",
            },
        });

        return response.data;
    },

    async getYesterday() {
        const response = await api.get(BASE_URL, {
            params: {
                period: "yesterday",
            },
        });

        return response.data;
    },

    async getWeek() {
        const response = await api.get(BASE_URL, {
            params: {
                period: "week",
            },
        });

        return response.data;
    },

    async getMonth() {
        const response = await api.get(BASE_URL, {
            params: {
                period: "month",
            },
        });

        return response.data;
    },

    async getCustomRange(startDate, endDate) {
        const response = await api.get(BASE_URL, {
            params: {
                period: "custom",
                start_date: startDate,
                end_date: endDate,
            },
        });

        return response.data;
    },
};

export default OPDHistoryService;