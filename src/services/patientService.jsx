import api from "../api/axios";

export const patientService = {

    getAll() {
        return api.get("/patients/");
    },

    create(data) {
        return api.post("/patients/", data);
    },

    update(id, data) {
        return api.put(`/patients/${id}`, data);
    },

    remove(id) {
        return api.delete(`/patients/${id}`);
    },

    search(query) {
        return api.get(`/patients/search?q=${query}`);
    }

};