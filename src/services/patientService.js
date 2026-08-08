import api from "../api/axios";

export const getPatients = () =>
    api.get("/patients/");

export const createPatient = (data) =>
    api.post("/patients/", data);

export const updatePatient = (id, data) =>
    api.put(`/patients/${id}`, data);

export const deletePatient = (id) =>
    api.delete(`/patients/${id}`);

export const getPatientVisits = (id) =>
    api.get(`/patients/${id}/visits`);