console.log("NEW PATIENTS VERSION LOADED");
import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    Plus,
    Search,
    Eye,
    Pencil,
    Trash2,
    Users,
    UserRound,
    Phone,
    X,
    Filter,
    ShieldCheck,
    ChevronRight,
    Sparkles
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../api/axios";

import PatientFormModal from "../components/patients/PatientFormModal";
import PatientDetailsModal from "../components/patients/PatientDetailsModal";
import DeleteModal from "../components/common/DeleteModal";

export default function Patients() {
    const initialForm = {
        name: "",
        father_name: "",
        age: "",
        gender: "",
        phone: "",
        cnic: "",
        address: ""
    };

    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [gender, setGender] = useState("all");

    const [form, setForm] = useState(initialForm);
    const [selectedPatient, setSelectedPatient] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [editing, setEditing] = useState(false);

    // FETCH PATIENTS
    async function loadPatients() {
        try {
            setLoading(true);
            const { data } = await api.get("/patients/");

            const sorted = [...(data || [])].sort(
                (a, b) => Number(b.id) - Number(a.id)
            );

            setPatients(sorted);
        } catch (error) {
            console.error(error);
            toast.error("Failed to sync patient registry");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadPatients();
    }, []);

    // FORM HANDLERS
    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function openCreate() {
        setEditing(false);
        setSelectedPatient(null);
        setForm(initialForm);
        setShowForm(true);
    }

    function openEdit(patient) {
        setEditing(true);
        setSelectedPatient(patient);

        setForm({
            name: patient.name || "",
            father_name: patient.father_name || "",
            age: patient.age !== null && patient.age !== undefined ? String(patient.age) : "",
            gender: patient.gender || "",
            phone: patient.phone || "",
            cnic: patient.cnic || "",
            address: patient.address || ""
        });

        setShowForm(true);
    }

    // SAVE PATIENT
    async function savePatient() {
        if (!form.name.trim()) {
            toast.error("Patient name is required");
            return;
        }

        if (!form.phone.trim()) {
            toast.error("Contact number is required");
            return;
        }

        try {
            setSaving(true);

            const payload = {
                ...form,
                age: form.age ? Number(form.age) : null
            };

            if (editing) {
                await api.put(`/patients/${selectedPatient.id}`, payload);
                toast.success("Patient profile updated successfully");
            } else {
                await api.post("/patients/", payload);
                toast.success("New patient registered successfully");
            }

            setShowForm(false);
            loadPatients();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.detail || "Unable to save patient file");
        } finally {
            setSaving(false);
        }
    }

    // DELETE PATIENT
    async function deletePatient() {
        try {
            await api.delete(`/patients/${selectedPatient.id}`);
            toast.success("Patient record permanently removed");
            setShowDelete(false);
            loadPatients();
        } catch (error) {
            console.error(error);
            toast.error("Operation failed");
        }
    }

    // SEARCH & FILTER
    const filteredPatients = useMemo(() => {
        const query = search.toLowerCase().trim();

        return patients.filter(patient => {
            const matchSearch =
                patient.name?.toLowerCase().includes(query) ||
                patient.phone?.includes(query) ||
                patient.patient_code?.toLowerCase().includes(query) ||
                patient.cnic?.includes(query);

            const matchGender =
                gender === "all" ||
                patient.gender?.toLowerCase() === gender;

            return matchSearch && matchGender;
        });
    }, [patients, search, gender]);

    const maleCount = useMemo(() => 
        patients.filter(p => p.gender?.toLowerCase() === "male").length, 
    [patients]);

    const femaleCount = useMemo(() => 
        patients.filter(p => p.gender?.toLowerCase() === "female").length, 
    [patients]);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16">
            
            {/* Top Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2 border border-blue-100/80">
                        <Sparkles size={13} />
                        Directory & Records
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                        Patient Registry
                    </h1>
                    <p className="text-sm text-slate-500 mt-1.5 max-w-xl">
                        Centralized healthcare records management system. View details, add new intake profiles, and oversee queue histories.
                    </p>
                </div>

                <button
                    onClick={openCreate}
                    className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/10 hover:shadow-blue-500/25 transition-all duration-300 self-start md:self-auto overflow-hidden active:scale-95"
                >
                    <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
                    <span>Register Patient</span>
                </button>
            </div>

            {/* Top Stat Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <ModernStatCard
                    title="Total Registered"
                    value={patients.length}
                    subtitle="Active profiles in system"
                    icon={<Users size={20} />}
                    badgeColor="blue"
                    percentage={100}
                />
                <ModernStatCard
                    title="Male Patients"
                    value={maleCount}
                    subtitle="Registered OPD demographic"
                    icon={<UserRound size={20} />}
                    badgeColor="indigo"
                    percentage={patients.length ? Math.round((maleCount / patients.length) * 100) : 0}
                />
                <ModernStatCard
                    title="Female Patients"
                    value={femaleCount}
                    subtitle="Registered OPD demographic"
                    icon={<UserRound size={20} />}
                    badgeColor="pink"
                    percentage={patients.length ? Math.round((femaleCount / patients.length) * 100) : 0}
                />
            </div>

            {/* Interactive Search & Filter Toolbar */}
            <div className="bg-white/80 backdrop-blur-md p-4 border border-slate-200/80 shadow-xs rounded-2xl flex flex-col lg:flex-row gap-3 items-center justify-between">
                <div className="relative flex-1 w-full">
                    <Search
                        size={18}
                        className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search by name, phone number, medical code, or CNIC..."
                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                    {search && (
                        <button 
                            onClick={() => setSearch("")}
                            className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100 transition"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-3 w-full lg:w-auto">
                    <div className="flex items-center gap-2 px-3 py-2 bg-slate-100/60 rounded-xl text-xs font-semibold text-slate-500 border border-slate-200/60 shrink-0">
                        <Filter size={14} />
                        <span>Filter:</span>
                    </div>
                    
                    <select
                        value={gender}
                        onChange={e => setGender(e.target.value)}
                        className="h-11 w-full lg:w-48 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 cursor-pointer"
                    >
                        <option value="all">All Genders</option>
                        <option value="male">Male Only</option>
                        <option value="female">Female Only</option>
                    </select>
                </div>
            </div>

            {/* Data Table */}
            <div className="overflow-hidden border border-slate-200/80 shadow-xs rounded-2xl bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-200/80">
                                <TableHead>Patient & Record</TableHead>
                                <TableHead>Medical Code</TableHead>
                                <TableHead className="text-center">Age</TableHead>
                                <TableHead className="text-center">Gender</TableHead>
                                <TableHead className="text-center">Contact Info</TableHead>
                                <TableHead className="text-right pr-8">Actions</TableHead>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="py-20 text-center">
                                        <div className="inline-flex flex-col items-center gap-3">
                                            <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
                                            <span className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Syncing Records...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredPatients.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-20 text-center">
                                        <div className="max-w-xs mx-auto text-center space-y-2">
                                            <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                                                <Users size={24} />
                                            </div>
                                            <p className="text-base font-semibold text-slate-800">No Patient Files Found</p>
                                            <p className="text-xs text-slate-400">Try adjusting your search query or filter configuration to discover matching profiles.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredPatients.map(patient => (
                                    <tr
                                        key={patient.id}
                                        className="group hover:bg-slate-50/90 transition-colors duration-150"
                                    >
                                        {/* PATIENT INFO */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3.5">
                                                <div className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:scale-105 transition-transform duration-200">
                                                    {patient.name?.charAt(0)?.toUpperCase() || "P"}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                                                        {patient.name}
                                                    </p>
                                                    <p className="text-xs text-slate-500 truncate mt-0.5">
                                                        {patient.father_name ? `S/O / D/O: ${patient.father_name}` : "Guardian info unavailable"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* MEDICAL CODE */}
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-medium border border-slate-200/60">
                                                <ShieldCheck size={13} className="text-slate-400" />
                                                {patient.patient_code || "N/A"}
                                            </span>
                                        </td>

                                        {/* AGE */}
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-medium text-slate-700">
                                                {patient.age ? `${patient.age} yrs` : "-"}
                                            </span>
                                        </td>

                                        {/* GENDER */}
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                                patient.gender?.toLowerCase() === 'male' 
                                                    ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                                                    : patient.gender?.toLowerCase() === 'female'
                                                    ? 'bg-pink-50 text-pink-700 border border-pink-100'
                                                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                                            }`}>
                                                <span className={`h-1.5 w-1.5 rounded-full ${
                                                    patient.gender?.toLowerCase() === 'male' ? 'bg-blue-500' :
                                                    patient.gender?.toLowerCase() === 'female' ? 'bg-pink-500' : 'bg-slate-400'
                                                }`}></span>
                                                {patient.gender || "Not Set"}
                                            </span>
                                        </td>

                                        {/* PHONE */}
                                        <td className="px-6 py-4 text-center">
                                            {patient.phone ? (
                                                <a 
                                                    href={`tel:${patient.phone}`}
                                                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50/80 transition-all border border-transparent hover:border-blue-100"
                                                >
                                                    <Phone size={13} className="text-slate-400 shrink-0" />
                                                    <span>{patient.phone}</span>
                                                </a>
                                            ) : (
                                                <span className="text-xs text-slate-400">-</span>
                                            )}
                                        </td>

                                        {/* ACTIONS */}
                                        <td className="px-6 py-4 text-right pr-6">
                                            <div className="flex items-center justify-end gap-1">
                                                <ActionButton
                                                    onClick={() => {
                                                        setSelectedPatient(patient);
                                                        setShowDetails(true);
                                                    }}
                                                    title="View Full Details"
                                                    hoverClass="hover:bg-blue-50 hover:text-blue-600"
                                                >
                                                    <Eye size={16} />
                                                </ActionButton>

                                                <ActionButton
                                                    onClick={() => openEdit(patient)}
                                                    title="Edit Record"
                                                    hoverClass="hover:bg-amber-50 hover:text-amber-600"
                                                >
                                                    <Pencil size={16} />
                                                </ActionButton>

                                                <ActionButton
                                                    onClick={() => {
                                                        setSelectedPatient(patient);
                                                        setShowDelete(true);
                                                    }}
                                                    title="Delete Patient Record"
                                                    hoverClass="hover:bg-rose-50 hover:text-rose-600"
                                                >
                                                    <Trash2 size={16} />
                                                </ActionButton>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Table Footer Bar */}
                {!loading && filteredPatients.length > 0 && (
                    <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                        <span>Showing <strong>{filteredPatients.length}</strong> patient records</span>
                        <div className="flex items-center gap-1 font-semibold text-slate-600 cursor-pointer hover:text-blue-600 transition">
                            <span>Manage Directory</span>
                            <ChevronRight size={14} />
                        </div>
                    </div>
                )}
            </div>

            {/* MODALS */}
            <PatientFormModal
                open={showForm}
                onClose={() => setShowForm(false)}
                form={form}
                handleChange={handleChange}
                onSave={savePatient}
                loading={saving}
                isEditing={editing}
            />

            <PatientDetailsModal
                open={showDetails}
                patient={selectedPatient}
                onClose={() => setShowDetails(false)}
            />

            <DeleteModal
                open={showDelete}
                title="Remove Patient File"
                message={`Are you sure you want to remove ${selectedPatient?.name}'s record? This process is permanent.`}
                onClose={() => setShowDelete(false)}
                onConfirm={deletePatient}
            />

        </div>
    );
}

/* SUB-COMPONENTS */

function ModernStatCard({ title, value, subtitle, icon, badgeColor = "blue", percentage }) {
    const badgeStyles = {
        blue: "bg-blue-50 text-blue-600 border-blue-100",
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
        pink: "bg-pink-50 text-pink-600 border-pink-100"
    };

    const progressStyles = {
        blue: "bg-blue-500",
        indigo: "bg-indigo-500",
        pink: "bg-pink-500"
    };

    return (
        <div className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div>
                <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {title}
                    </span>
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center border ${badgeStyles[badgeColor]} group-hover:scale-110 transition-transform duration-300`}>
                        {icon}
                    </div>
                </div>

                <div className="flex items-baseline justify-between">
                    <h2 className="text-3xl font-black tracking-tight text-slate-900">
                        {value}
                    </h2>
                    <span className="text-xs font-bold text-slate-500">
                        {percentage}%
                    </span>
                </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100">
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-2">
                    <div 
                        className={`h-full rounded-full ${progressStyles[badgeColor]} transition-all duration-500`} 
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                <p className="text-xs text-slate-400 truncate">
                    {subtitle}
                </p>
            </div>
        </div>
    );
}

function TableHead({ children, className = "" }) {
    return (
        <th className={`px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 ${className}`}>
            {children}
        </th>
    );
}

function ActionButton({ children, onClick, title, hoverClass }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={`h-9 w-9 rounded-xl flex items-center justify-center text-slate-400 transition-all duration-200 active:scale-95 ${hoverClass}`}
        >
            {children}
        </button>
    );
}