import { useEffect, useState } from "react";
import {
    X,
    User,
    Stethoscope,
    Building2,
    Wallet,
    Phone,
    Mail,
    DoorOpen,
    Clock,
    Loader2,
    CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

const initialForm = {
    name: "",
    department: "",
    specialization: "",
    consultation_fee: "",
    phone: "",
    email: "",
    room_no: "",
    available_days: [],
    start_time: "",
    end_time: "",
    is_active: true,
};

export default function AddDoctor({
    open,
    onClose,
    editingDoctor = null,
    onSaved,
}) {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const isEdit = Boolean(editingDoctor);

    useEffect(() => {
        if (!open) return;

        if (editingDoctor) {
            setForm({
                name: editingDoctor.name || "",
                department: editingDoctor.department || "",
                specialization: editingDoctor.specialization || "",
                consultation_fee: editingDoctor.consultation_fee?.toString() || "",
                phone: editingDoctor.phone || "",
                email: editingDoctor.email || "",
                room_no: editingDoctor.room_no || "",
                available_days: editingDoctor.available_days
                    ? editingDoctor.available_days
                          .split(",")
                          .map(day => day.trim())
                          .filter(Boolean)
                    : [],
                start_time: editingDoctor.start_time
                    ? editingDoctor.start_time.slice(0, 5)
                    : "09:00",
                end_time: editingDoctor.end_time
                    ? editingDoctor.end_time.slice(0, 5)
                    : "17:00",
                is_active: editingDoctor.is_active ?? true,
            });
        } else {
            setForm(initialForm);
        }

        setErrors({});
    }, [open, editingDoctor]);

    if (!open) return null;

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    }

    function toggleDay(day) {
        setForm(prev => {
            const exists = prev.available_days.includes(day);

            return {
                ...prev,
                available_days: exists
                    ? prev.available_days.filter(item => item !== day)
                    : [...prev.available_days, day]
            };
        });
    }

    function validate() {
        const err = {};

        if (!form.name.trim()) err.name = "Doctor name is required.";
        if (!form.department.trim()) err.department = "Department is required.";
        if (!form.specialization.trim()) err.specialization = "Specialization is required.";
        
        if (!form.consultation_fee)
            err.consultation_fee = "Consultation fee is required.";
        else if (Number(form.consultation_fee) < 0)
            err.consultation_fee = "Invalid fee amount.";

        if (form.email && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
            err.email = "Invalid email address.";
        }

        if (form.phone && !/^[0-9+\-\s()]{7,20}$/.test(form.phone)) {
            err.phone = "Invalid phone number.";
        }

        if (form.available_days.length === 0)
            err.available_days = "Select available days.";

        if (!form.start_time) err.start_time = "Start time required.";
        if (!form.end_time) err.end_time = "End time required.";

        if (form.start_time && form.end_time && form.start_time >= form.end_time) {
            err.end_time = "End time must be after start time.";
        }

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validate()) {
            toast.error("Please fix the errors.");
            return;
        }

        const payload = {
            name: form.name.trim(),
            department: form.department.trim(),
            specialization: form.specialization.trim(),
            consultation_fee: Number(form.consultation_fee),
            phone: form.phone.trim(),
            email: form.email.trim(),
            room_no: form.room_no.trim(),
            available_days: form.available_days.join(","),
            start_time: form.start_time,
            end_time: form.end_time,
        };

        if (isEdit) {
            payload.is_active = form.is_active;
        }

        try {
            setLoading(true);

            if (isEdit) {
                await api.put(`/doctors/${editingDoctor.id}`, payload);
                toast.success("Doctor updated successfully.");
            } else {
                await api.post("/doctors/", payload);
                toast.success("Doctor added successfully.");
            }

            if (onSaved) onSaved();
            if (onClose) onClose();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.detail || "Unable to save doctor.");
        } finally {
            setLoading(false);
        }
    }

    const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
    const labelClass = "flex items-center gap-2 mb-2 text-sm font-medium text-slate-700";
    const errorClass = "mt-1.5 text-xs font-medium text-red-600";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            {isEdit ? "Update Doctor" : "Add New Doctor"}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Manage doctor information and availability schedule.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
                    >
                        <X size={22} />
                    </button>
                </div>
                
                {/* Form Content */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-1">
                    <div className="px-8 py-6 space-y-8 max-h-[65vh] overflow-y-auto">

                        {/* Basic Information */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-base font-semibold text-slate-800">
                                    Doctor Information
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Basic professional details and department info
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelClass}>
                                        <User size={16} className="text-slate-400" />
                                        Doctor Name *
                                    </label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Dr. Ahmed Khan"
                                    />
                                    {errors.name && <p className={errorClass}>{errors.name}</p>}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <Building2 size={16} className="text-slate-400" />
                                        Department *
                                    </label>
                                    <input
                                        name="department"
                                        value={form.department}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Dermatology"
                                    />
                                    {errors.department && <p className={errorClass}>{errors.department}</p>}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <Stethoscope size={16} className="text-slate-400" />
                                        Specialization *
                                    </label>
                                    <input
                                        name="specialization"
                                        value={form.specialization}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Skin Specialist"
                                    />
                                    {errors.specialization && <p className={errorClass}>{errors.specialization}</p>}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <Wallet size={16} className="text-slate-400" />
                                        Consultation Fee *
                                    </label>
                                    <input
                                        type="number"
                                        name="consultation_fee"
                                        value={form.consultation_fee}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="2000"
                                    />
                                    {errors.consultation_fee && <p className={errorClass}>{errors.consultation_fee}</p>}
                                </div>
                            </div>
                        </section>

                        <hr className="border-slate-100" />

                        {/* Contact Section */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-base font-semibold text-slate-800">
                                    Contact & Clinic Details
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Communication channels and room location
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <div>
                                    <label className={labelClass}>
                                        <Phone size={16} className="text-slate-400" />
                                        Phone
                                    </label>
                                    <input
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="03001234567"
                                    />
                                    {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <Mail size={16} className="text-slate-400" />
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="doctor@email.com"
                                    />
                                    {errors.email && <p className={errorClass}>{errors.email}</p>}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <DoorOpen size={16} className="text-slate-400" />
                                        Room No
                                    </label>
                                    <input
                                        name="room_no"
                                        value={form.room_no}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Room 12"
                                    />
                                </div>
                            </div>
                        </section>

                        <hr className="border-slate-100" />

                        {/* Schedule */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-base font-semibold text-slate-800">
                                    Availability Schedule
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Set working hours and operational days
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelClass}>
                                        <Clock size={16} className="text-slate-400" />
                                        Start Time *
                                    </label>
                                    <input
                                        type="time"
                                        name="start_time"
                                        value={form.start_time}
                                        onChange={handleChange}
                                        className={inputClass}
                                    />
                                    {errors.start_time && <p className={errorClass}>{errors.start_time}</p>}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <Clock size={16} className="text-slate-400" />
                                        End Time *
                                    </label>
                                    <input
                                        type="time"
                                        name="end_time"
                                        value={form.end_time}
                                        onChange={handleChange}
                                        className={inputClass}
                                    />
                                    {errors.end_time && <p className={errorClass}>{errors.end_time}</p>}
                                </div>
                            </div>

                            <div className="pt-2">
                                <label className="text-sm font-medium text-slate-700 block mb-2">
                                    Available Days *
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                                    {DAYS.map(day => (
                                        <button
                                            type="button"
                                            key={day}
                                            onClick={() => toggleDay(day)}
                                            className={`rounded-xl border py-2.5 text-xs font-medium transition ${
                                                form.available_days.includes(day)
                                                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                            }`}
                                        >
                                            {day.slice(0, 3)}
                                        </button>
                                    ))}
                                </div>
                                {errors.available_days && <p className={errorClass}>{errors.available_days}</p>}
                            </div>
                        </section>

                        {/* Active status checkbox for edit */}
                        {isEdit && (
                            <div className="pt-2">
                                <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 bg-slate-50/50 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="is_active"
                                        checked={form.is_active}
                                        onChange={handleChange}
                                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <CheckCircle2 size={17} className="text-emerald-600" />
                                        Active Doctor Account
                                    </span>
                                </label>
                            </div>
                        )}

                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-8 py-4 bg-slate-50/50">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition"
                        >
                            Cancel
                        </button>

                        <button
                            disabled={loading}
                            type="submit"
                            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-70 shadow-sm transition"
                        >
                            {loading && (
                                <Loader2 size={16} className="animate-spin" />
                            )}
                            {loading ? "Saving..." : isEdit ? "Update Doctor" : "Add Doctor"}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}