import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import api from "../api/axios";

export default function useOPD() {

    const [visits, setVisits] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [doctorFilter, setDoctorFilter] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const [tokenData, setTokenData] = useState(null);

    // ==========================================
    // Load Today's Visits
    // ==========================================

    const loadVisits = async () => {

        try {

            setLoading(true);

            const response = await api.get(
                "/opd/today"
            );

            setVisits(
                response.data || []
            );

        }

        catch (error) {

            console.error(error);

            toast.error(
                "Unable to load today's visits."
            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadVisits();

    }, []);

    // ==========================================
    // Filters
    // ==========================================

    const filteredVisits = useMemo(() => {

        return visits.filter((visit) => {

            const keyword =
                search.toLowerCase();

            const matchesSearch =

                visit.patient_name
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                visit.doctor_name
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                String(
                    visit.token_number
                ).includes(search);

            const matchesDoctor =

                doctorFilter === ""

                ||

                visit.doctor_name ===
                doctorFilter;

            const matchesStatus =

                statusFilter === ""

                ||

                visit.status ===
                statusFilter;

            return (

                matchesSearch &&

                matchesDoctor &&

                matchesStatus

            );

        });

    }, [

        visits,

        search,

        doctorFilter,

        statusFilter

    ]);

    // ==========================================
    // Dashboard
    // ==========================================

    const waiting = visits.filter(

        visit =>

        visit.status === "Waiting"

    ).length;

    const completed = visits.filter(

        visit =>

        visit.status === "Completed"

    ).length;

    const cancelled = visits.filter(

        visit =>

        visit.status === "Cancelled"

    ).length;

    const totalRevenue = visits.reduce(

    (total, visit) =>

        total +

        Number(
            visit.amount_received || 0
        ),

    0

);
    // ==========================================
    // Cancel Visit
    // ==========================================

    const cancelVisit = async (

        visitId

    ) => {

        try {

            await api.post(

                `/opd/${visitId}/cancel`

            );

            toast.success(

                "Visit cancelled."

            );

            loadVisits();

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data?.detail ||

                "Unable to cancel visit."

            );

        }

    };

const changeStatus = async (
    id,
    status
) => {

    try {

        await api.put(
            `/opd/${id}/status`,
            null,
            {
                params: {
                    status
                }
            }
        );

        toast.success(
            `Patient marked as ${status}`
        );

        await loadVisits();

    } catch (error) {

        console.error(error);

        toast.error(
            "Unable to update status"
        );

    }

};

    // ==========================================
    // Reprint Token
    // ==========================================

  // ==========================================
// Reprint Token
// ==========================================

const reprintToken = async (visit) => {

    try {

        const response = await api.get(
            `/opd/${visit.id}/reprint`
        );

        setTokenData(response.data);

    } catch (error) {

        console.error(error);

        toast.error(
            "Unable to print token"
        );

    }

};
    return {

        loading,

        visits,

        filteredVisits,

        search,

        setSearch,

        doctorFilter,

        setDoctorFilter,

        statusFilter,

        setStatusFilter,

        waiting,

        completed,

        cancelled,

        totalRevenue,

        tokenData,

        setTokenData,

        loadVisits,

        cancelVisit,

        reprintToken,
        changeStatus

    };

}