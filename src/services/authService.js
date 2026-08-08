import api from "../api/axios";

const authService = {

    login: async (username, password) => {

        const form = new URLSearchParams();

        form.append("username", username);
        form.append("password", password);

        const response = await api.post("/auth/login", form);

        return response.data;

    },

    getCurrentUser: async () => {

        const response = await api.get("/auth/me");

        return response.data;

    },

    changePassword: async (payload) => {

        const response = await api.post(
            "/auth/change-password",
            payload
        );

        return response.data;

    },

    logout: () => {

        localStorage.removeItem("token");

    },

};

export default authService;