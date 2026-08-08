import { 
    useState, 
    useEffect 
} from "react";

import {
    Eye,
    EyeOff,
    Sparkles,
    Lock,
    User,
    ShieldCheck,
    Zap,
    Activity,
    Loader2,
    Building2
} from "lucide-react";

import {
    useNavigate
} from "react-router-dom";

import api from "../api/axios";

export default function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    /*
        AI STYLE TYPEWRITER
    */
    const messages = [
        "Intelligence in patient care.",
        "Redefining clinical workflows.",
        "Seamless OPD queue architecture.",
        "Enterprise medical intelligence."
    ];

    const [messageIndex, setMessageIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentMessage = messages[messageIndex];

        const timer = setTimeout(() => {
            if (!deleting) {
                if (displayText.length < currentMessage.length) {
                    setDisplayText(currentMessage.substring(0, displayText.length + 1));
                } else {
                    setTimeout(() => setDeleting(true), 1600);
                }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(currentMessage.substring(0, displayText.length - 1));
                } else {
                    setDeleting(false);
                    setMessageIndex((messageIndex + 1) % messages.length);
                }
            }
        }, deleting ? 30 : 60);

        return () => clearTimeout(timer);
    }, [displayText, deleting, messageIndex]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const formData = new URLSearchParams();
            formData.append("username", username);
            formData.append("password", password);

            const response = await api.post(
                "/auth/login",
                formData,
                {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    }
                }
            );

            localStorage.setItem("token", response.data.access_token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Invalid credentials provided. Please check your access level."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        /* Fixed to h-screen and overflow-hidden to prevent any page-level scrolling */
        <div className="h-screen w-full flex items-center justify-center bg-slate-50 text-slate-800 font-sans p-4 sm:p-6 overflow-hidden selection:bg-emerald-500 selection:text-white">

            {/* Main Container - Fixed maximum height for perfect PC display */}
            <div className="w-full max-w-[960px] max-h-[95vh] lg:h-[580px] bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col lg:flex-row relative z-10">

                {/* LEFT SECTION (Clinical Medical Showcase Theme) */}
                <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-emerald-950 text-white p-10 flex-col justify-between">
                    
                    {/* Background Graphic Overlay */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-300 via-transparent to-transparent pointer-events-none"></div>

                    {/* Top Branding Header */}
                    <div className="flex items-center gap-3 relative z-10">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-inner">
                            <Building2 size={20} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                                SkinSolutions
                            </h1>
                            <p className="text-[10px] font-bold text-emerald-400 tracking-widest uppercase">
                                Clinical Ecosystem
                            </p>
                        </div>
                    </div>

                    {/* Center Dynamic Typewriter Headline */}
                    <div className="relative z-10 my-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-5 tracking-wide shadow-sm">
                            <Activity size={14} className="animate-pulse" />
                            Next-Gen OPD Intelligence
                        </div>

                        <h2 className="text-4xl font-extrabold tracking-tight leading-[1.2] min-h-[95px] text-white">
                            {displayText}
                            <span className="text-emerald-400 font-light animate-pulse ml-1">|</span>
                        </h2>

                        <p className="mt-3 text-sm text-emerald-100/70 leading-relaxed font-normal max-w-sm">
                            Designed for elite medical specialists and clinic administrators. Streamline admissions, token generation, and real-time operational oversight safely.
                        </p>
                    </div>

                    {/* Bottom Trust Indicators */}
                    <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-emerald-800/60 pt-5">
                        <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                                <ShieldCheck size={14} />
                                Encrypted
                            </div>
                            <p className="text-emerald-100/50 text-[11px] font-medium">HIPAA Aligned</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                                <Zap size={14} />
                                Real-time
                            </div>
                            <p className="text-emerald-100/50 text-[11px] font-medium">Instant Sync</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                                <Sparkles size={14} />
                                Optimized
                            </div>
                            <p className="text-emerald-100/50 text-[11px] font-medium">Zero Latency</p>
                        </div>
                    </div>

                </div>

                {/* RIGHT SECTION (Clean Professional Login Form) */}
                <div className="w-full lg:w-1/2 p-8 lg:p-10 flex flex-col justify-center relative bg-white overflow-y-auto lg:overflow-hidden">

                    {/* Mobile Header Identifier */}
                    <div className="lg:hidden flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                            <Building2 size={20} />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-slate-900">SkinSolutions</h1>
                            <p className="text-[11px] text-emerald-600 font-bold uppercase tracking-wider">Clinical Portal</p>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
                            Sign In
                        </h2>
                        <p className="text-sm text-slate-500 mt-1.5">
                            Enter your credentials to access your console.
                        </p>
                    </div>

                    {/* Error Alert Box */}
                    {error && (
                        <div className="mb-5 bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2.5 shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0"></span>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        
                        {/* Username Input Field */}
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-1">
                                Username or Staff ID
                            </label>
                            {/* Wrapper handles borders and focus states */}
                            <div className="flex items-center w-full rounded-xl bg-slate-50 border border-slate-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10 transition-all duration-200 overflow-hidden shadow-inner">
                                {/* Icon Container with fixed padding */}
                                <div className="pl-4 pr-3 py-3.5 text-slate-400 flex items-center justify-center">
                                    <User size={18} />
                                </div>
                                {/* Input Container taking remaining space */}
                                <input
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="e.g. dr_admin"
                                    required
                                    className="flex-1 w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm outline-none border-none py-3.5 pr-4"
                                />
                            </div>
                        </div>

                        {/* Password Input Field */}
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-1">
                                Password
                            </label>
                            {/* Wrapper handles borders and focus states */}
                            <div className="flex items-center w-full rounded-xl bg-slate-50 border border-slate-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10 transition-all duration-200 overflow-hidden shadow-inner">
                                {/* Icon Container */}
                                <div className="pl-4 pr-3 py-3.5 text-slate-400 flex items-center justify-center">
                                    <Lock size={18} />
                                </div>
                                {/* Input Container */}
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••••••"
                                    required
                                    className="flex-1 w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm outline-none border-none py-3.5"
                                />
                                {/* Toggle Button */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="px-4 py-3.5 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer flex items-center justify-center outline-none"
                                    title={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Action Submit Button */}
                        <button
                            disabled={loading}
                            className="w-full mt-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:shadow-emerald-600/30 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin text-white" />
                                    <span>Authenticating...</span>
                                </>
                            ) : (
                                <span>Sign In to Console</span>
                            )}
                        </button>

                    </form>

                    {/* Footer Info */}
                    <div className="mt-8 pt-5 border-t border-slate-100 text-center text-[11px] text-slate-400">
                        © {new Date().getFullYear()} SkinSolutions Clinical Suite
                    </div>

                </div>

            </div>

        </div>
    );
}