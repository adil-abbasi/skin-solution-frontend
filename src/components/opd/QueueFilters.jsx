import { Search } from "lucide-react";

export default function QueueFilters({

    search,
    setSearch,

    doctorFilter,
    setDoctorFilter,

    statusFilter,
    setStatusFilter,

    visits

}) {

    const doctors = [
        ...new Set(
            visits.map((v) => v.doctor_name).filter(Boolean)
        )
    ];

    return (

        <div className="bg-white rounded-2xl shadow-sm border p-5">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div className="relative">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input

                        value={search}

                        onChange={(e) =>
                            setSearch(e.target.value)
                        }

                        placeholder="Search patient or token..."

                        className="
                        w-full
                        border
                        rounded-xl
                        pl-10
                        pr-4
                        py-3
                        outline-none
                        focus:ring-2
                        focus:ring-blue-500
                        "

                    />

                </div>

                <select

                    value={doctorFilter}

                    onChange={(e) =>
                        setDoctorFilter(e.target.value)
                    }

                    className="
                    border
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    "

                >

                    <option value="">
                        All Doctors
                    </option>

                    {

                        doctors.map((doctor) => (

                            <option
                                key={doctor}
                                value={doctor}
                            >

                                {doctor}

                            </option>

                        ))

                    }

                </select>

                <select

                    value={statusFilter}

                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }

                    className="
                    border
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    "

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

        </div>

    );

}