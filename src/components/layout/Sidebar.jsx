import { useState } from "react";
import {
    LayoutDashboard,
    Users,
    UserRound,
    Settings,
    LogOut,
    ClipboardList,
    History,
    Building2,
    MoreVertical
} from "lucide-react";

import {
    NavLink,
    useNavigate
} from "react-router-dom";

const menu = [
    {
        id: "dashboard",
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard"
    },
    {
        id: "patients",
        name: "Patient Registry",
        icon: Users,
        path: "/patients"
    },
    {
        id: "doctors",
        name: "Medical Staff",
        icon: UserRound,
        path: "/doctors"
    },
    {
        id: "opd",
        name: "Active Queue",
        icon: ClipboardList,
        path: "/opd"
    },
    {
        id: "history",
        name: "OPD History",
        icon: History,
        path: "/opd-history"
    },
    {
        id: "settings",
        name: "Configurations",
        icon: Settings,
        path: "/settings"
    }
];

export default function Sidebar() {
    const navigate = useNavigate();
    const [showUserMenu, setShowUserMenu] = useState(false);

    const user = JSON.parse(localStorage.getItem("user")) || {};

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <aside className="w-[280px] bg-white border-r border-slate-200/80 h-screen flex flex-col flex-shrink-0 z-20 relative shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
            
            {/* Brand Header - Yahan se border-b remove kar diya gaya hai seamless look ke liye */}
            <div className="h-20 px-6 flex items-center gap-3.5 bg-white/50 backdrop-blur-xl relative">
                {/* Subtle top accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner shrink-0">
                    <Building2 size={22} />
                </div>
                <div>
                    <h1 className="text-xl font-black tracking-tight text-slate-900 leading-tight">
                        SkinSolutions
                    </h1>
                    <p className="text-[10px] font-bold text-emerald-600 tracking-widest uppercase mt-0.5">
                        Clinical Core
                    </p>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 py-6 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-4">
                    Main Menu
                </p>

                <div className="space-y-1.5">
                    {menu.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                onClick={() => setShowUserMenu(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                                        isActive 
                                            ? "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100/50" 
                                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <Icon 
                                            size={20} 
                                            className={`transition-colors duration-200 ${isActive ? "text-emerald-600" : "text-slate-400 group-hover:text-emerald-500"}`}
                                        />
                                        <span className={`text-sm font-bold ${isActive ? "text-emerald-800" : "text-slate-600 group-hover:text-slate-900"}`}>
                                            {item.name}
                                        </span>
                                    </>
                                )}
                            </NavLink>
                        );
                    })}
                </div>
            </nav>

            {/* User Profile & Interactive Logout Section */}
            <div className="p-4 border-t border-slate-200/80 bg-slate-50/50 relative">
                
                {/* Popover Logout Menu */}
                <div 
                    className={`absolute bottom-[100%] left-4 right-4 mb-2 bg-white border border-slate-200/80 rounded-2xl shadow-xl p-2 transition-all duration-200 origin-bottom ${
                        showUserMenu ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                    }`}
                >
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl bg-rose-50/50 hover:bg-rose-50 text-rose-600 transition-all duration-200 active:scale-[0.98] group"
                    >
                        <div className="bg-rose-100/50 p-1.5 rounded-lg text-rose-500 group-hover:text-rose-600 transition-colors">
                            <LogOut size={16} />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-bold group-hover:text-rose-700 transition-colors leading-tight">
                                End Session
                            </p>
                            <p className="text-[10px] font-semibold text-rose-400/80 mt-0.5">
                                Sign out of console
                            </p>
                        </div>
                    </button>
                </div>

                {/* Clickable Profile Trigger */}
                <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl transition-all duration-200 border ${
                        showUserMenu 
                            ? "bg-white border-slate-200 shadow-sm" 
                            : "bg-transparent border-transparent hover:bg-slate-200/50"
                    }`}
                >
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-black text-base shadow-sm shrink-0">
                                {user.full_name?.charAt(0)?.toUpperCase() || "A"}
                            </div>
                            <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-emerald-500 border-2 border-slate-50 rounded-full"></div>
                        </div>

                        <div className="text-left min-w-0">
                            <p className="text-sm font-extrabold text-slate-900 truncate leading-tight">
                                {user.full_name || "System Admin"}
                            </p>
                            <p className="text-[11px] font-bold text-slate-500 truncate capitalize mt-0.5">
                                {user.role || "Administrator"}
                            </p>
                        </div>
                    </div>

                    <div className={`p-1.5 rounded-lg transition-colors ${showUserMenu ? "bg-slate-100 text-slate-600" : "text-slate-400"}`}>
                        <MoreVertical size={16} />
                    </div>
                </button>

            </div>

        </aside>
    );
}