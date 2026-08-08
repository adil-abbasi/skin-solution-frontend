import { ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";

export default function Topbar() {
    const user = JSON.parse(localStorage.getItem("user")) || {};
    const firstName = user.full_name ? user.full_name.split(" ")[0] : "Admin";

    // Dynamic Greeting based on Time
    const [greeting, setGreeting] = useState("Good Evening");
    
    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 17) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, []);

    const today = new Date();
    const date = today.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    return (
        <header className="sticky top-0 z-30 h-20 bg-white/80 backdrop-blur-2xl border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 relative">
            
            {/* Subtle top accent line (Matching the Sidebar) */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
            
            {/* Left: Dynamic Personalized Greeting */}
            <div className="flex items-center gap-3">
                <div className="flex flex-col">
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                        {greeting}, {firstName} <span className="animate-bounce origin-bottom inline-block">👋</span>
                    </h2>
                    <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">
                        {date}
                    </p>
                </div>
            </div>

            {/* Right: System Status */}
            <div className="flex items-center">
                {/* System Secure Badge */}
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-100/50 cursor-default shadow-sm hover:shadow-md transition-shadow">
                    <ShieldCheck size={16} className="text-emerald-500" />
                    <span className="text-xs font-bold text-emerald-700 tracking-wide uppercase">System Secured</span>
                </div>
            </div>

        </header>
    );
}