import { useMemo, useState } from "react";
import {
    Plus,
    Search,
    Users,
    UserCheck,
    UserX,
    Edit,
    Power,
    Calendar,
    Clock,
    Stethoscope,
    ShieldCheck,
    X,
    Sparkles,
    DoorOpen
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";
import useDoctors from "../../hooks/useDoctors";
import AddDoctor from "../../components/doctors/AddDoctor";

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
        const keyword = search.toLowerCase().trim();

        return doctors.filter((doctor) => {
            return (
                doctor.name?.toLowerCase().includes(keyword) ||
                doctor.department?.toLowerCase().includes(keyword) ||
                doctor.specialization?.toLowerCase().includes(keyword) ||
                doctor.doctor_code?.toLowerCase().includes(keyword)
            );
        });
    }, [doctors, search]);

    const totalDoctors = doctors.length;
    const activeDoctors = doctors.filter(doctor => doctor.is_active).length;
    const inactiveDoctors = totalDoctors - activeDoctors;

    const handleEdit = (doctor) => {
        setEditingDoctor(doctor);
        setOpenModal(true);
    };

    const handleAdd = () => {
        setEditingDoctor(null);
        setOpenModal(true);
    };

    const handleStatus = async (doctor) => {
        try {
            await api.put(
                `/doctors/${doctor.id}`,
                {
                    is_active: !doctor.is_active
                }
            );
            toast.success(
                doctor.is_active
                    ? "Doctor deactivated successfully."
                    : "Doctor activated successfully."
            );
            loadDoctors();
        }
        catch (error) {
            toast.error(
                error.response?.data?.detail ||
                "Unable to update doctor status."
            );
        }
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2 border border-blue-100/80">
                        <Sparkles size={13} />
                        Medical Staff Directory
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                        Doctors & Specialists
                    </h1>
                    <p className="text-sm text-slate-500 mt-1.5 max-w-xl">
                        Manage clinical practitioners, operational consultation schedules, room assignments, and active accounts.
                    </p>
                </div>

                <button
                    onClick={handleAdd}
                    className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/10 hover:shadow-blue-500/25 transition-all duration-300 self-start md:self-auto overflow-hidden active:scale-95 cursor-pointer"
                >
                    <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
                    <span>Add New Doctor</span>
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Total Doctors */}
                <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Total Doctors
                        </p>
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 mt-1">
                            {totalDoctors}
                        </h2>
                        <span className="text-xs font-medium text-slate-500 mt-1 block">Registered in clinic system</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center border bg-blue-50 text-blue-600 border-blue-100 group-hover:scale-110 transition-transform duration-300">
                        <Users size={22} />
                    </div>
                </div>

                {/* Active Doctors */}
                <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Active Accounts
                        </p>
                        <h2 className="text-3xl font-black tracking-tight text-emerald-600 mt-1">
                            {activeDoctors}
                        </h2>
                        <span className="text-xs font-medium text-emerald-600/80 mt-1 block">Available for OPD shifts</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center border bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:scale-110 transition-transform duration-300">
                        <UserCheck size={22} />
                    </div>
                </div>

                {/* Inactive Doctors */}
                <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Inactive Accounts
                        </p>
                        <h2 className="text-3xl font-black tracking-tight text-rose-600 mt-1">
                            {inactiveDoctors}
                        </h2>
                        <span className="text-xs font-medium text-rose-600/80 mt-1 block">Temporarily off-duty</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center border bg-rose-50 text-rose-600 border-rose-100 group-hover:scale-110 transition-transform duration-300">
                        <UserX size={22} />
                    </div>
                </div>

            </div>

            {/* Interactive Search Toolbar */}
            <div className="bg-white/80 backdrop-blur-md p-4 border border-slate-200/80 shadow-xs rounded-2xl flex items-center">
                <div className="relative flex-1 w-full">
                    <Search
                        size={18}
                        className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by doctor name, department, medical specialization, or staff code..."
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
            </div>

            {/* Doctors Data Table */}
            <div className="overflow-hidden border border-slate-200/80 shadow-xs rounded-2xl bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-200/80">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Staff Code</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Doctor Profile</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Department</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Fee</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Room</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Availability</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Shift Timings</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right pr-6">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={9} className="py-20 text-center">
                                        <div className="inline-flex flex-col items-center gap-3">
                                            <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
                                            <span className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Loading medical rosters...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredDoctors.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="py-20 text-center">
                                        <div className="max-w-xs mx-auto text-center space-y-2">
                                            <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                                                <Stethoscope size={24} />
                                            </div>
                                            <p className="text-base font-semibold text-slate-800">No Doctors Found</p>
                                            <p className="text-xs text-slate-400">Try checking your keyword search or add a new doctor profile to the registry.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredDoctors.map((doctor) => (
                                    <tr
                                        key={doctor.id}
                                        className="group hover:bg-slate-50/90 transition-colors duration-150"
                                    >
                                        {/* Code */}
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-medium border border-slate-200/60">
                                                <ShieldCheck size={13} className="text-slate-400" />
                                                {doctor.doctor_code || "N/A"}
                                            </span>
                                        </td>

                                        {/* Doctor info */}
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
                                                        <span>{doctor.specialization || "General Specialist"}</span>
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

                                        {/* Available Days */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1.5 text-slate-600">
                                                <Calendar size={14} className="text-slate-400 shrink-0" />
                                                <span className="text-xs font-medium truncate max-w-[140px]" title={doctor.available_days}>
                                                    {doctor.available_days || "Not specified"}
                                                </span>
                                            </div>
                                        </td>

                                        {/* Timing */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1.5 text-slate-600 text-xs font-medium whitespace-nowrap">
                                                <Clock size={14} className="text-slate-400 shrink-0" />
                                                <span>
                                                    {doctor.start_time ? doctor.start_time.slice(0, 5) : "--:--"} 
                                                    {" - "} 
                                                    {doctor.end_time ? doctor.end_time.slice(0, 5) : "--:--"}
                                                </span>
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

                                        {/* Actions */}
                                        <td className="px-6 py-4 text-right pr-6">
                                            <div className="flex justify-end gap-1.5">
                                                <button
                                                    onClick={() => handleEdit(doctor)}
                                                    title="Edit Doctor Profile"
                                                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100 transition active:scale-95 cursor-pointer"
                                                >
                                                    <Edit size={14} />
                                                    <span>Edit</span>
                                                </button>

                                                <button
                                                    onClick={() => handleStatus(doctor)}
                                                    title={doctor.is_active ? "Deactivate Doctor Account" : "Activate Doctor Account"}
                                                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold transition active:scale-95 cursor-pointer ${
                                                        doctor.is_active
                                                            ? "bg-rose-50 text-rose-600 hover:bg-rose-100"
                                                            : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                                    }`}
                                                >
                                                    <Power size={14} />
                                                    <span>{doctor.is_active ? "Deactivate" : "Activate"}</span>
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

            {/* Add / Edit Doctor Modal Integration */}
            <AddDoctor
                open={openModal}
                editingDoctor={editingDoctor}
                onClose={() => {
                    setOpenModal(false);
                    setEditingDoctor(null);
                }}
                onSaved={() => {
                    loadDoctors();
                    setOpenModal(false);
                    setEditingDoctor(null);
                }}
            />

        </div>
    );
}