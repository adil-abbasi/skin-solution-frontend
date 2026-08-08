import { 
    useMemo,
    useState,
    useEffect
} from "react";

import {
    Plus,
    Search,
    CalendarPlus,
    Phone,
    Users,
    ShieldCheck,
    Sparkles,
    X
} from "lucide-react";

import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom"; // IMPORT ADDED

import usePatients from "../../hooks/usePatients";

import PatientFormModal from "../../components/patients/PatientFormModal";
import CreateVisitModal from "../../components/opd/CreateVisitModal";

export default function Patients() {
    const {
        patients,
        search,
        setSearch,
        addPatient
    } = usePatients();

    const [searchParams, setSearchParams] = useSearchParams(); // URL PARAMS ADDED

    const emptyForm = {
        name: "",
        father_name: "",
        age: "",
        gender: "",
        phone: "",
        cnic: "",
        address: ""
    };

    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [visitPatient, setVisitPatient] = useState(null);
    const [loading, setLoading] = useState(false);

    /*
    ============================
    AUTO-OPEN MODAL FIX
    ============================
    Agar URL mein ?add=true hoga (e.g. redirected from OPD page), 
    toh form modal automatically open ho jayega.
    */
    useEffect(() => {
        if (searchParams.get("add") === "true") {
            setShowForm(true);
            // URL se ?add=true hata dein takay refresh par bar bar open na ho
            searchParams.delete("add");
            setSearchParams(searchParams, { replace: true });
        }
    }, [searchParams, setSearchParams]);


    /*
    ============================
    SORT + SEARCH
    ============================
    */
    const filteredPatients = useMemo(() => {
        let data = [...(patients || [])];

        data.sort(
            (a, b) => Number(b.id) - Number(a.id)
        );

        return data.filter(patient => {
            const value = search.toLowerCase().trim();

            return (
                patient.name
                ?.toLowerCase()
                .includes(value)
                ||
                patient.phone
                ?.includes(value)
                ||
                patient.patient_code
                ?.toLowerCase()
                .includes(value)
                ||
                patient.cnic
                ?.includes(value)
            );
        });
    }, [
        patients,
        search
    ]);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSave(e) {
        e.preventDefault();

        if (!form.name.trim()) {
            toast.error("Patient name is required");
            return;
        }

        if (!form.phone.trim()) {
            toast.error("Contact number is required");
            return;
        }

        try {
            setLoading(true);

            const newPatient = await addPatient({
                ...form,
                age: form.age ? Number(form.age) : null
            });

            toast.success("Patient registered successfully");

            setForm(emptyForm);
            setShowForm(false);

            /*
            =========================
            DIRECT VISIT FLOW
            =========================
            After adding patient:
            open create visit modal
            */
            if (newPatient) {
                setVisitPatient(newPatient);
            }
        } catch (error) {
            console.error("Add Patient Error:", error);
            // IMPROVED ERROR HANDLING: Display exact backend error to the user
            const errorMessage = error.response?.data?.detail || "Unable to save patient. Please check your data.";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }

    const totalPatientsCount = patients?.length || 0;

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16 font-sans">
            
            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-100/80">
                        <Sparkles size={14} />
                        OPD & Queue Intake
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                        Patient Directory
                    </h1>
                    <p className="text-sm text-slate-500 mt-2 max-w-xl leading-relaxed">
                        Manage patient accounts, search historical records, and seamlessly transition into immediate OPD visit token generation.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all duration-300 self-start md:self-auto overflow-hidden active:scale-95"
                >
                    <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
                    <span>Register Patient</span>
                </button>
            </div>

            {/* QUICK STAT */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="border border-slate-200/80 bg-white rounded-3xl p-6 shadow-sm flex items-center justify-between group cursor-default hover:shadow-md transition-shadow">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Registered</p>
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 mt-1">{totalPatientsCount}</h2>
                    </div>
                    <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                        <Users size={22} />
                    </div>
                </div>
            </div>

            {/* TOOLBAR */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative flex-1 w-full">
                    <Search
                        size={18}
                        className="absolute left-4 top-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search patient name, phone, medical code, or CNIC..."
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-11 pr-10 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-inner"
                    />
                    {search && (
                        <button 
                            onClick={() => setSearch("")}
                            className="absolute right-3.5 top-3.5 text-slate-400 hover:text-rose-500 p-0.5 rounded-md hover:bg-rose-50 transition-colors"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>
            </div>

            {/* PATIENT TABLE */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/50 border-b border-slate-200/80">
                            <tr>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Patient
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Code
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Phone
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredPatients.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="py-16 text-center text-sm font-medium text-slate-400"
                                    >
                                        No patients found matching your search.
                                    </td>
                                </tr>
                            ) : (
                                filteredPatients.map((patient) => (
                                    <tr
                                        key={patient.id}
                                        className="hover:bg-slate-50/80 transition-colors duration-150 group"
                                    >
                                        {/* Patient */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:shadow-md transition-shadow">
                                                    {patient.name?.charAt(0)?.toUpperCase() || "P"}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-slate-900 truncate">
                                                        {patient.name}
                                                    </p>
                                                    <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                                                        {patient.father_name || "No guardian info"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Code */}
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-mono font-bold border border-slate-200/80 shadow-sm">
                                                <ShieldCheck size={14} className="text-emerald-500" />
                                                {patient.patient_code || "-"}
                                            </span>
                                        </td>

                                        {/* Phone */}
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {patient.phone ? (
                                                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                                                    <Phone size={14} className="text-slate-400 group-hover:text-emerald-500 transition-colors" />
                                                    {patient.phone}
                                                </div>
                                            ) : (
                                                "-"
                                            )}
                                        </td>

                                        {/* Action */}
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center">
                                                <button
                                                    onClick={() => setVisitPatient(patient)}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100/50 px-4 py-2.5 text-xs font-bold shadow-sm transition-all duration-200 hover:bg-emerald-100 hover:shadow active:scale-95"
                                                >
                                                    <CalendarPlus size={16} />
                                                    Create Visit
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

            {/* ADD PATIENT MODAL */}
            <PatientFormModal
                open={showForm}
                onClose={() => setShowForm(false)}
                form={form}
                handleChange={handleChange}
                onSave={handleSave}
                loading={loading}
                isEditing={false}
            />

            {/* CREATE VISIT MODAL */}
            <CreateVisitModal
                open={Boolean(visitPatient)}
                patient={visitPatient}
                onClose={() => setVisitPatient(null)}
                onSuccess={() => {
                    setVisitPatient(null);
                }}
            />

        </div>
    );
}