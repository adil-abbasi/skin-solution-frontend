import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";

const emptyForm = {
    name: "",
    father_name: "",
    age: "",
    gender: "Male",
    phone: "",
    cnic: "",
    address: ""
};

export default function usePatients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [selectedPatient, setSelectedPatient] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    const [form, setForm] = useState(emptyForm);

    const loadPatients = async () => {
        try {
            setLoading(true);

            const res = await api.get("/patients/");

            setPatients(res.data || []);
        } catch (error) {
            toast.error("Failed to load patients");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void loadPatients();
    }, []);

    const addPatient = async (data) => {

    try {

        await api.post("/patients/", {

            ...data,

            age: Number(data.age)

        });


        toast.success("Patient added");


        setShowForm(false);


        await loadPatients();


    } catch (error) {

        toast.error("Unable to add patient");

        console.error(error);

    }

};
    const editPatient = async () => {
        if (!selectedPatient) return;

        try {
            await api.put(`/patients/${selectedPatient.id}`, {
                ...form,
                age: Number(form.age),
            });

            toast.success("Patient updated");

            setShowForm(false);

            setSelectedPatient(null);

            await loadPatients();
        } catch (error) {
            toast.error("Update failed");
            console.error(error);
        }
    };

    const removePatient = async () => {
        if (!selectedPatient) return;

        try {
            await api.delete(`/patients/${selectedPatient.id}`);

            toast.success("Patient deleted");

            setShowDelete(false);

            setSelectedPatient(null);

            await loadPatients();
        } catch (error) {
            toast.error("Delete failed");
            console.error(error);
        }
    };

    return {
        patients,
        setPatients,

        loading,

        search,
        setSearch,

        selectedPatient,
        setSelectedPatient,

        showForm,
        setShowForm,

        showDelete,
        setShowDelete,

        showDetails,
        setShowDetails,

        form,
        setForm,

        loadPatients,

        addPatient,
        editPatient,
        removePatient
    };
}