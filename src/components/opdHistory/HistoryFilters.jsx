import {
    Search,
    RotateCw,
    CalendarDays,
    Download,
} from "lucide-react";

import useDoctors from "../../hooks/useDoctors";

export default function HistoryFilters({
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

    refresh,

    onExport,
}) {

    const { doctors } = useDoctors();

    const periods = [
        { value: "today", label: "Today" },
        { value: "yesterday", label: "Yesterday" },
        { value: "week", label: "Last 7 Days" },
        { value: "month", label: "This Month" },
        { value: "custom", label: "Custom" },
    ];

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            {/* Header */}

            <div className="mb-5 flex items-center justify-between">

                <div>

                    <h2 className="text-lg font-semibold text-slate-800">
                        Filters
                    </h2>

                    <p className="text-sm text-slate-500">
                        Search and filter OPD history
                    </p>

                </div>

                <button
                    onClick={refresh}
                    className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-slate-50"
                >
                    <RotateCw size={17} />
                    Refresh
                </button>

            </div>

            {/* Period Buttons */}

            <div className="mb-6 flex flex-wrap gap-3">

                {periods.map((item) => (

                    <button
                        key={item.value}
                        onClick={() => setPeriod(item.value)}
                        className={`rounded-xl px-4 py-2 text-sm font-medium transition

                        ${
                            period === item.value
                                ? "bg-blue-600 text-white shadow"
                                : "border bg-white text-slate-600 hover:bg-slate-100"
                        }`}
                    >
                        {item.label}
                    </button>

                ))}

            </div>

            {/* Search + Filters */}

            <div className="grid gap-4 lg:grid-cols-4">

                {/* Search */}

                <div className="relative lg:col-span-2">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search Patient, Token or Visit No..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                    />

                </div>

                {/* Doctor */}

                <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="rounded-xl border p-3 focus:border-blue-500"
                >

                    <option value="">
                        All Doctors
                    </option>

                    {doctors.map((doctor) => (

                        <option
                            key={doctor.id}
                            value={doctor.id}
                        >
                            {doctor.name}
                        </option>

                    ))}

                </select>

                {/* Status */}

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="rounded-xl border p-3 focus:border-blue-500"
                >

                    <option value="">
                        All Status
                    </option>

                    <option value="Waiting">
                        Waiting
                    </option>

                    <option value="Completed">
                        Completed
                    </option>

                    <option value="Cancelled">
                        Cancelled
                    </option>

                </select>

            </div>

            {/* Custom Date */}

            {period === "custom" && (

                <div className="mt-5 grid gap-4 md:grid-cols-2">

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-medium">

                            <CalendarDays size={16} />

                            Start Date

                        </label>

                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) =>
                                setStartDate(e.target.value)
                            }
                            className="w-full rounded-xl border p-3"
                        />

                    </div>

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-medium">

                            <CalendarDays size={16} />

                            End Date

                        </label>

                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) =>
                                setEndDate(e.target.value)
                            }
                            className="w-full rounded-xl border p-3"
                        />

                    </div>

                </div>

            )}

            {/* Footer */}

            <div className="mt-6 flex justify-end">

                <button
                    onClick={onExport}
                    className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
                >

                    <Download size={18} />

                    Export Excel

                </button>

            </div>

        </div>

    );

}