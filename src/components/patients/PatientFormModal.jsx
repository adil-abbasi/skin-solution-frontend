import {
    X,
    User,
    UserRound,
    Calendar,
    Phone,
    CreditCard,
    MapPin,
    Loader2
} from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function PatientFormModal({
    open,
    onClose,
    form,
    handleChange,
    onSave,
    loading,
    isEditing
}) {
    // New state to track validation errors for each field
    const [errors, setErrors] = useState({});

    // Reset errors when modal is closed
    useEffect(() => {
        if (!open) {
            setErrors({});
        }
    }, [open]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newErrors = {};

        // 1. Name Validation
        if (!form.name || !form.name.trim()) {
            newErrors.name = "Patient name is required.";
        }

        // 2. Phone Validation (Required & Exactly 11 digits)
        if (!form.phone || !form.phone.trim()) {
            newErrors.phone = "Mobile number is required.";
        } else if (form.phone.length !== 11) {
            newErrors.phone = "Mobile number must be exactly 11 digits.";
        }

        // 3. CNIC Validation (Optional, but if entered must be 13)
        if (form.cnic && form.cnic.length !== 13) {
            newErrors.cnic = "CNIC must be exactly 13 digits.";
        }

        // If there are errors, set them and stop submission
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            toast.error("Please fill required fields correctly.");
            return;
        }

        // If no errors, clear the errors state and proceed to save
        setErrors({});
        onSave(e);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            if (e.target.tagName !== "TEXTAREA") {
                e.preventDefault();
                handleSubmit(e);
            }
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 font-sans transition-all duration-300">
            
            <div className="w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200/50">
                
                {/* HEADER */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white relative">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                            {isEditing ? "Update Patient" : "Register Patient"}
                        </h2>
                        <p className="text-sm font-medium text-slate-500 mt-1">
                            {isEditing ? "Modify existing patient details" : "Enter new patient credentials securely"}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="p-2 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-colors duration-200"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* FORM BODY & FOOTER */}
                <form
                    onSubmit={handleSubmit}
                    onKeyDown={handleKeyDown}
                    className="flex-1 flex flex-col overflow-hidden"
                >
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <Field icon={<User size={16} />} label="Patient Name *" error={errors.name}>
                                <Input
                                    name="name"
                                    value={form.name}
                                    handleChange={(e) => {
                                        handleChange(e);
                                        if (errors.name) setErrors(prev => ({ ...prev, name: null }));
                                    }}
                                    placeholder="Enter full name"
                                    hasError={!!errors.name}
                                />
                            </Field>

                            <Field icon={<UserRound size={16} />} label="Father / Husband Name">
                                <Input
                                    name="father_name"
                                    value={form.father_name}
                                    handleChange={handleChange}
                                    placeholder="Enter guardian name"
                                />
                            </Field>

                            <Field icon={<Calendar size={16} />} label="Age">
                                <Input
                                    type="number"
                                    name="age"
                                    value={form.age}
                                    handleChange={handleChange}
                                    placeholder="Years"
                                />
                            </Field>

                            <Field label="Gender">
                                <select
                                    name="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-inner"
                                >
                                    <option value="" disabled>Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </Field>

                            <Field icon={<Phone size={16} />} label="Mobile Number *" error={errors.phone}>
                                <Input
                                    name="phone"
                                    value={form.phone}
                                    handleChange={(e) => {
                                        const value = e.target.value.replace(/\D/g, "");
                                        if (value.length <= 11) {
                                            handleChange({ target: { name: "phone", value } });
                                            if (errors.phone) setErrors(prev => ({ ...prev, phone: null }));
                                        }
                                    }}
                                    placeholder="03XXXXXXXXX"
                                    hasError={!!errors.phone}
                                />
                            </Field>

                            <Field icon={<CreditCard size={16} />} label="CNIC" error={errors.cnic}>
                                <Input
                                    name="cnic"
                                    value={form.cnic}
                                    handleChange={(e) => {
                                        const value = e.target.value.replace(/\D/g, "");
                                        if (value.length <= 13) {
                                            handleChange({ target: { name: "cnic", value } });
                                            if (errors.cnic) setErrors(prev => ({ ...prev, cnic: null }));
                                        }
                                    }}
                                    placeholder="Without dashes (13 digits)"
                                    hasError={!!errors.cnic}
                                />
                            </Field>

                            <Field icon={<MapPin size={16} />} label="Address" full>
                                <textarea
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    className="w-full min-h-[120px] rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-inner resize-none"
                                    placeholder="Enter complete residential address"
                                />
                            </Field>

                        </div>
                    </div>

                    {/* FOOTER BUTTONS */}
                    <div className="flex items-center justify-end gap-3 px-6 py-5 border-t border-slate-100 bg-slate-50/50">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 font-bold text-sm shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-colors duration-200 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 hover:shadow-emerald-600/30 transition-all duration-200 active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    <span>Processing...</span>
                                </>
                            ) : (
                                <span>{isEditing ? "Update Patient" : "Save Patient"}</span>
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

/* 
=========================
SUB-COMPONENTS
=========================
*/

function Field({ label, icon, children, full, error }) {
    return (
        <div className={full ? "md:col-span-2" : ""}>
            <label className="flex items-center gap-2 mb-2 text-sm font-bold text-slate-600 tracking-wide">
                {icon && <span className="text-slate-400">{icon}</span>}
                {label}
            </label>
            {children}
            {/* INLINE ERROR MESSAGE DISPLAY */}
            {error && (
                <p className="mt-1.5 text-xs font-bold text-rose-500 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                    <span className="w-1 h-1 rounded-full bg-rose-500 inline-block"></span>
                    {error}
                </p>
            )}
        </div>
    );
}

function Input({ name, type = "text", placeholder, value, handleChange, hasError }) {
    return (
        <input
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={handleChange}
            className={`h-12 w-full rounded-xl border px-4 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:ring-4 shadow-inner ${
                hasError 
                    ? "border-rose-300 bg-rose-50/50 focus:border-rose-500 focus:ring-rose-500/10 focus:bg-white" 
                    : "border-slate-200 bg-slate-50 focus:border-emerald-500 focus:ring-emerald-500/10 focus:bg-white"
            }`}
        />
    );
}