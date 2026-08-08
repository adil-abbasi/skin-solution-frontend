import { useState } from "react";
import {
    Plus,
    Sparkles
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useOPD from "../hooks/useOPD";

import QueueStats from "../components/opd/QueueStats";
import QueueFilters from "../components/opd/QueueFilters";
import QueueTable from "../components/opd/QueueTable";
import TokenSlip from "../components/opd/TokenSlip";

export default function OPD() {
    const navigate = useNavigate();

    const {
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
        totalRevenue,
        cancelVisit,
        changeStatus,
        reprintToken
    } = useOPD();

    const [tokenData, setTokenData] = useState(null);

    const handleViewPatient = (visit) => {
        console.log("View Patient", visit);
        // modal will be added next
    };

    const handleComplete = async (visit) => {
        await changeStatus(visit.id, "Completed");
    };

    const handleCancel = async (visit) => {
        await cancelVisit(visit.id);
    };

    const handleReprint = async (visit) => {
        const data = await reprintToken(visit.id);
        setTokenData(data);
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16 font-sans">

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-100/80">
                        <Sparkles size={14} />
                        Active Queue
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                        Today's OPD
                    </h1>
                    <p className="text-sm text-slate-500 mt-2 max-w-xl leading-relaxed">
                        Monitor and manage today's active patient queue, update visit statuses, and generate or reprint token slips.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/patients?add=true")}
                        className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all duration-300 self-start md:self-auto overflow-hidden active:scale-95"
                    >
                        <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
                        <span>New Patient</span>
                    </button>
                </div>
            </div>

            {/* QUEUE STATS */}
            <QueueStats
                total={visits?.length || 0}
                waiting={waiting}
                completed={completed}
                revenue={totalRevenue}
            />

            {/* QUEUE FILTERS */}
            <QueueFilters
                search={search}
                setSearch={setSearch}
                doctorFilter={doctorFilter}
                setDoctorFilter={setDoctorFilter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                visits={visits}
            />

            {/* QUEUE TABLE */}
            <QueueTable
                visits={filteredVisits}
                loading={loading}
                cancelVisit={handleCancel}
                changeStatus={handleComplete}
                viewPatient={handleViewPatient}
                reprintToken={handleReprint}
            />

            {/* TOKEN SLIP MODAL */}
            <TokenSlip
                open={Boolean(tokenData)}
                data={tokenData}
                onClose={() => setTokenData(null)}
            />

        </div>
    );
}