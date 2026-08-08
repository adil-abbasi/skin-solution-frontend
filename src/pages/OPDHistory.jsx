import {
    FileClock,
    Sparkles,
    Download,
    Loader2
} from "lucide-react";

import { useState } from "react";
import toast from "react-hot-toast";

// Ensure you import your API instance correctly
import api from "../api/axios"; 
import useOPDHistory from "../hooks/useOPDHistory";

import HistorySummaryCards from "../components/opdHistory/HistorySummaryCards";
import HistoryFilters from "../components/opdHistory/HistoryFilters";
import HistoryTable from "../components/opdHistory/HistoryTable";
import HistoryPagination from "../components/opdHistory/HistoryPagination";

import PatientViewModal from "../components/opdHistory/PatientViewModal";
import TokenPrintModal from "../components/opdHistory/TokenPrintModal";

export default function OPDHistory() {
    const [selectedVisit, setSelectedVisit] = useState(null);
    const [printData, setPrintData] = useState(null);
    
    // New state to manage the download loading spinner
    const [isExporting, setIsExporting] = useState(false);

    const {
        loading,
        records,
        summary,
        pagination,
        period,
        setPeriod,
        search,
        setSearch,
        doctorId,
        setDoctorId,
        status,
        setStatus,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        page,
        setPage,
        refresh,
        cancelVisit,
        reprintToken,
    } = useOPDHistory();

    const handleView = (visit) => {
        setSelectedVisit(visit);
    };

    const handlePrint = async (visit) => {
        try {
            const data = await reprintToken(visit.id);
            setPrintData(data);
        } catch (error) {
            console.error("Print error", error);
            toast.error("Failed to reprint token.");
        }
    };

    const handleCancel = async (visit) => {
        const confirm = window.confirm(
            "Are you sure you want to cancel this visit?"
        );

        if (!confirm) return;

        try {
            await cancelVisit(visit.id);
            refresh();
            toast.success("Visit cancelled successfully.");
        } catch (error) {
            console.error("Cancel error", error);
            toast.error("Failed to cancel visit.");
        }
    };

    const exportFilters = {
        period,
        search: search || undefined,
        doctor_id: doctorId || undefined,
        status: status || undefined,
        start_date: period === "custom" ? startDate : undefined,
        end_date: period === "custom" ? endDate : undefined,
    };

    /* 
    =========================================
    EXCEL EXPORT LOGIC (ISSUE RESOLVED)
    =========================================
    */
    const handleExportExcel = async () => {
        try {
            setIsExporting(true);
            
            // API call - Make sure your backend endpoint is correct here!
            // responseType: 'blob' is MANDATORY for downloading files via Axios
            const response = await api.get("/opd/history/export", {
                params: exportFilters,
                responseType: 'blob' 
            });

            // Create a blob URL and force download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            
            // Set dynamic filename with date
            const dateStr = new Date().toISOString().split('T')[0];
            link.setAttribute('download', `OPD_History_${dateStr}.xlsx`);
            
            document.body.appendChild(link);
            link.click();
            
            // Cleanup
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
            
            toast.success("Excel file downloaded successfully!");

        } catch (error) {
            console.error("Export error:", error);
            toast.error("Failed to download Excel file. Please check server.");
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16 font-sans">
            
            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6 pt-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-100/80">
                        <Sparkles size={14} />
                        Historical Records
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50 shadow-inner">
                            <FileClock size={20} />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                            OPD History
                        </h1>
                    </div>
                    <p className="text-sm text-slate-500 mt-2 max-w-xl leading-relaxed">
                        Review previous patient visits, track payment status, and export medical records seamlessly.
                    </p>
                </div>

                {/* UPDATED EXPORT BUTTON */}
                <button
                    onClick={handleExportExcel}
                    disabled={isExporting}
                    className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 hover:shadow-emerald-600/30 transition-all duration-300 self-start md:self-auto overflow-hidden active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
                >
                    {isExporting ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            <span>Exporting...</span>
                        </>
                    ) : (
                        <>
                            <Download size={18} className="transition-transform group-hover:-translate-y-0.5 duration-300" />
                            <span>Export to Excel</span>
                        </>
                    )}
                </button>
            </div>

            {/* SUMMARY CARDS */}
            <HistorySummaryCards summary={summary} />

            {/* FILTERS */}
            <HistoryFilters
                period={period}
                setPeriod={(v) => {
                    setPeriod(v);
                    setPage(1);
                }}
                search={search}
                setSearch={(v) => {
                    setSearch(v);
                    setPage(1);
                }}
                doctorId={doctorId}
                setDoctorId={(v) => {
                    setDoctorId(v);
                    setPage(1);
                }}
                status={status}
                setStatus={(v) => {
                    setStatus(v);
                    setPage(1);
                }}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                refresh={refresh}
            />

            {/* DATA TABLE */}
            <HistoryTable
                loading={loading}
                records={records}
                onView={handleView}
                onPrint={handlePrint}
                onCancel={handleCancel}
            />

            {/* PAGINATION */}
            <HistoryPagination
                pagination={pagination}
                page={page}
                setPage={setPage}
            />

            {/* MODALS */}
            {selectedVisit && (
                <PatientViewModal
                    visit={selectedVisit}
                    onClose={() => setSelectedVisit(null)}
                />
            )}

            {printData && (
                <TokenPrintModal
                    data={printData}
                    onClose={() => setPrintData(null)}
                />
            )}
        </div>
    );
}