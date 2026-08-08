import { useMemo, useState } from "react";
import {
    Plus,
    Search,
    UserCheck,
    UserX,
    Users,
    Sparkles,
    Stethoscope,
    DoorOpen,
    Edit,
    X
} from "lucide-react";

import useDoctors from "../../hooks/useDoctors";
import AddDoctor from "./AddDoctor.jsx";

export default function Doctors() {
    const {
        doctors,
        loading,
        loadDoctors
    } = useDoctors();

    const [search, setSearch] = useState("");
    const [openModal, setOpenModal] = useState(false);
    const [editingDoctor, setEditingDoctor] = useState(null);

    const filteredDoctors = useMemo(() => {
        return (doctors || []).filter((doctor) => {
            const value = search.toLowerCase().trim();
            return (
                doctor.name?.toLowerCase().includes(value) ||
                doctor.department?.toLowerCase().includes(value) ||
                doctor.specialization?.toLowerCase().includes(value) ||
                doctor.doctor_code?.toLowerCase().includes(value)
            );
        });
    }, [doctors, search]);

    const totalDoctors = doctors?.length || 0;
    const activeDoctors = (doctors || []).filter((doctor) => doctor.is_active).length;
    const inactiveDoctors = totalDoctors - activeDoctors;

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2 border border-blue-100/80">
                        <Sparkles size={13} />
                        Medical Staff Management
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                        Doctors
                    </h1>
                    <p className="text-sm text-slate-500 mt-1.5 max-w-xl">
                        Manage clinical practitioners, department assignments, schedules, and active system status.
                    </p>
                </div>

                <button
                    onClick={() => {
                        setEditingDoctor(null);
                        setOpenModal(true);
                    }}
                    className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/10 hover:shadow-blue-500/25 transition-all duration-300 self-start md:self-auto overflow-hidden active:scale-95 cursor-pointer"
                >
                    <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
                    <span>Add Doctor</span>
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Total */}
                <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Doctors</p>
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 mt-1">{totalDoctors}</h2>
                        <span className="text-xs font-medium text-slate-500 mt-1 block">Registered in clinic</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center border bg-blue-50 text-blue-600 border-blue-100 group-hover:scale-110 transition-transform duration-300">
                        <Users size={22} />
                    </div>
                </div>

                {/* Active */}
                <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Active</p>
                        <h2 className="text-3xl font-black tracking-tight text-emerald-600 mt-1">{activeDoctors}</h2>
                        <span className="text-xs font-medium text-emerald-600/80 mt-1 block">Ready for shifts</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center border bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:scale-110 transition-transform duration-300">
                        <UserCheck size={22} />
                    </div>
                </div>

                {/* Inactive */}
                <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Inactive</p>
                        <h2 className="text-3xl font-black tracking-tight text-rose-600 mt-1">{inactiveDoctors}</h2>
                        <span className="text-xs font-medium text-rose-600/80 mt-1 block">Off-duty status</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center border bg-rose-50 text-rose-600 border-rose-100 group-hover:scale-110 transition-transform duration-300">
                        <UserX size={22} />
                    </div>
                </div>

            </div>

            {/* Advanced Search & Result Counter Toolbar */}
            <div className="bg-white/80 backdrop-blur-md p-4 border border-slate-200/80 shadow-xs rounded-2xl flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative flex-1 w-full">
                    <Search
                        size={18}
                        className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search doctor by name, department, specialization, or staff code..."
                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                    {search && (
                        <button 
                            onClick={() => setSearch("")}
                            className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100 transition cursor-pointer"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                {/* Real-time search counter badge */}
                <div className="px-4 py-2 bg-slate-100/60 rounded-xl text-xs font-semibold text-slate-500 border border-slate-200/60 shrink-0 self-stretch sm:self-auto flex items-center justify-center">
                    <span>Showing <strong>{filteredDoctors.length}</strong> of <strong>{totalDoctors}</strong> doctors</span>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden border border-slate-200/80 shadow-xs rounded-2xl bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-200/80">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Doctor Profile</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Department</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Fee</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Room</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right pr-6">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="py-20 text-center">
                                        <div className="inline-flex flex-col items-center gap-3">
                                            <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
                                            <span className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Loading doctors...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredDoctors.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-20 text-center">
                                        <div className="max-w-xs mx-auto text-center space-y-2">
                                            <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                                                <Stethoscope size={24} />
                                            </div>
                                            <p className="text-base font-semibold text-slate-800">No Doctors Found</p>
                                            <p className="text-xs text-slate-400">
                                                {search ? `No matches found for "${search}". Try another keyword.` : "No doctor profiles registered yet."}
                                            </p>
                                            {search && (
                                                <button 
                                                    onClick={() => setSearch("")}
                                                    className="mt-2 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                                                >
                                                    Clear search query
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredDoctors.map((doctor) => (
                                    <tr
                                        key={doctor.id}
                                        className="group hover:bg-slate-50/90 transition-colors duration-150"
                                    >
                                        {/* Doctor */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3.5">
                                                <div className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:scale-105 transition-transform duration-200">
                                                    {doctor.name?.charAt(0)?.toUpperCase() || "D"}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                                                        {doctor.name}
                                                    </p>
                                                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                                                        <Stethoscope size={12} className="text-blue-500 shrink-0" />
                                                        <span>{doctor.specialization || "Specialist"}</span>
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Department */}
                                        <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                            {doctor.department || "-"}
                                        </td>

                                        {/* Fee */}
                                        <td className="px-6 py-4 text-sm font-bold text-slate-900">
                                            Rs. {doctor.consultation_fee ? Number(doctor.consultation_fee).toLocaleString() : "0"}
                                        </td>

                                        {/* Room */}
                                        <td className="px-6 py-4">
                                            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                                                <DoorOpen size={14} className="text-slate-400" />
                                                <span>{doctor.room_no || "-"}</span>
                                            </div>
                                        </td>

                                        {/* Status */}
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                                                doctor.is_active
                                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                                    : "bg-rose-50 text-rose-700 border border-rose-100"
                                            }`}>
                                                <span className={`h-1.5 w-1.5 rounded-full ${doctor.is_active ? "bg-emerald-500" : "bg-rose-500"}`}></span>
                                                {doctor.is_active ? "Active" : "Inactive"}
                                            </span>
                                        </td>

                                        {/* Action */}
                                        <td className="px-6 py-4 text-right pr-6">
                                            <div className="flex justify-end">
                                                <button
                                                    onClick={() => {
                                                        setEditingDoctor(doctor);
                                                        setOpenModal(true);
                                                    }}
                                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100 transition active:scale-95 cursor-pointer shadow-xs"
                                                >
                                                    <Edit size={14} />
                                                    <span>Edit Profile</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AddDoctor
                open={openModal}
                editingDoctor={editingDoctor}
                onClose={() => {
                    setOpenModal(false);
                    setEditingDoctor(null);
                }}
                onSaved={() => {
                    loadDoctors();
                }}
            />

        </div>
    );
}