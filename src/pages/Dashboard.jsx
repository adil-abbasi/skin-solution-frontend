import { useEffect, useState } from "react";
import {
    Users,
    Wallet,
    Activity,
    CalendarDays,
    Clock3,
    CheckCircle2,
    XCircle,
    UserPlus,
    Stethoscope,
    CreditCard,
    Wifi,
    Sparkles
} from "lucide-react";

import api from "../api/axios";
import StatCard from "../components/common/StatCard";
import Card from "../components/common/Card";

export default function Dashboard() {
    const [stats, setStats] = useState({
        total_patients_today: 0,
        waiting: 0,
        completed: 0,
        cancelled: 0,
        revenue_today: 0,
    });

    const [loading, setLoading] = useState(true);

    async function loadDashboard() {
        try {
            const response = await api.get("/dashboard/");
            setStats(response.data);
        } catch (error) {
            console.error("Dashboard error:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadDashboard();
    }, []);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16 font-sans">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-100/80">
                        <Sparkles size={14} />
                        Live Operations
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                        Dashboard
                    </h1>
                    <p className="text-sm text-slate-500 mt-2 max-w-xl leading-relaxed">
                        Monitor today's clinical operations, active patient flow, and financial metrics in real-time.
                    </p>
                </div>

                <div className="flex items-center gap-3.5 bg-white border border-slate-200/80 shadow-sm rounded-2xl px-5 py-3.5 self-start md:self-auto hover:shadow-md transition-shadow">
                    <div className="bg-emerald-50/80 p-2 rounded-xl text-emerald-600 border border-emerald-100/50">
                        <CalendarDays size={18} />
                    </div>
                    <span className="text-sm font-bold text-slate-700">
                        {new Date().toLocaleDateString(undefined, {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                    </span>
                </div>
            </div>

            {/* Top Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <StatCard
                    title="Today's Patients"
                    value={loading ? "..." : stats.total_patients_today}
                    icon={<Users size={20} />}
                    color="emerald"
                />
                <StatCard
                    title="Waiting Queue"
                    value={loading ? "..." : stats.waiting}
                    icon={<Clock3 size={20} />}
                    color="amber"
                />
                <StatCard
                    title="Completed Visits"
                    value={loading ? "..." : stats.completed}
                    icon={<CheckCircle2 size={20} />}
                    color="emerald"
                />
                <StatCard
                    title="Today's Revenue"
                    value={loading ? "..." : `Rs ${stats.revenue_today.toLocaleString()}`}
                    icon={<Wallet size={20} />}
                    color="emerald"
                />
            </div>

            {/* Middle Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                
                {/* Queue Overview Component (Takes up 2 Columns) */}
                <div className="lg:col-span-2 flex flex-col">
                    <Card className="flex-1 flex flex-col justify-between p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm bg-white">
                        <div>
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                                        Queue Overview
                                    </h2>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1.5">
                                        Current OPD Status Breakdown
                                    </p>
                                </div>
                                <div className="h-12 w-12 flex items-center justify-center bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/50 shadow-inner">
                                    <Activity size={20} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <QueueCard
                                    title="Waiting Patients"
                                    value={loading ? "..." : stats.waiting}
                                    icon={<Clock3 size={20} />}
                                    color="yellow"
                                />
                                <QueueCard
                                    title="Completed Visits"
                                    value={loading ? "..." : stats.completed}
                                    icon={<CheckCircle2 size={20} />}
                                    color="green"
                                />
                                <QueueCard
                                    title="Cancelled"
                                    value={loading ? "..." : stats.cancelled}
                                    icon={<XCircle size={20} />}
                                    color="red"
                                />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Performance Component */}
                <div className="flex flex-col">
                    <Card className="flex-1 flex flex-col p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm bg-white">
                        <h2 className="text-xl font-extrabold tracking-tight text-slate-900 mb-6">
                            Performance
                        </h2>
                        <div className="flex-1 flex flex-col justify-center gap-1.5">
                            <InfoRow
                                label="Patients Served"
                                value={loading ? "..." : stats.completed}
                            />
                            <InfoRow
                                label="Revenue Generated"
                                value={loading ? "..." : `Rs ${stats.revenue_today.toLocaleString()}`}
                            />
                            <InfoRow
                                label="Queue Status"
                                value="Active"
                                green
                            />
                        </div>
                    </Card>
                </div>

            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                
                {/* Recent Activity */}
                <div className="flex flex-col">
                    <Card className="flex-1 flex flex-col p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm bg-white">
                        <h2 className="text-xl font-extrabold tracking-tight text-slate-900 mb-6">
                            Recent Activity
                        </h2>
                        <div className="flex-1 flex flex-col justify-center space-y-1">
                            <ActivityItem
                                icon={<UserPlus size={18} />}
                                title="Patient Registered"
                                description="New patient added to system workflow."
                            />
                            <ActivityItem
                                icon={<Stethoscope size={18} />}
                                title="Consultation Completed"
                                description="Doctor successfully finished consultation."
                            />
                            <ActivityItem
                                icon={<CreditCard size={18} />}
                                title="Payment Received"
                                description="Today's financial payment recorded securely."
                            />
                        </div>
                    </Card>
                </div>

                {/* Clinic Overview */}
                <div className="flex flex-col">
                    <Card className="flex-1 flex flex-col p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm bg-white">
                        <h2 className="text-xl font-extrabold tracking-tight text-slate-900 mb-6">
                            Clinic Health
                        </h2>
                        <div className="flex-1 flex flex-col justify-center gap-1.5">
                            <InfoRow
                                label="Total Intake Today"
                                value={loading ? "..." : stats.total_patients_today}
                            />
                            <InfoRow
                                label="Gross Revenue"
                                value={loading ? "..." : `Rs ${stats.revenue_today.toLocaleString()}`}
                            />
                            <InfoRow
                                label="OPD Routing"
                                value="Active"
                                green
                            />
                            <InfoRow
                                label="System Status"
                                value="Online & Synced"
                                green
                                icon={<Wifi size={16} />}
                            />
                        </div>
                    </Card>
                </div>

            </div>

        </div>
    );
}

/* 
=========================
SUB-COMPONENTS
=========================
*/

function QueueCard({ title, value, icon, color }) {
    const styles = {
        yellow: "bg-amber-50 text-amber-600 border-amber-200/60",
        green: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
        red: "bg-rose-50 text-rose-600 border-rose-200/60"
    };

    return (
        <div className="border border-slate-200/70 rounded-2xl p-5 bg-slate-50/50 hover:bg-white shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full min-h-[140px] group cursor-default">
            <div className="flex items-center justify-between">
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border shadow-inner ${styles[color]} group-hover:scale-110 transition-transform duration-300`}>
                    {icon}
                </div>
            </div>
            <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate">
                    {title}
                </p>
                <h3 className="text-3xl font-black tracking-tight text-slate-900 mt-1">
                    {value}
                </h3>
            </div>
        </div>
    );
}

function InfoRow({ label, value, green, icon }) {
    return (
        <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-none group">
            <div className="flex items-center gap-3">
                {icon && <span className="text-slate-400 group-hover:text-emerald-500 transition-colors">{icon}</span>}
                <span className="text-sm font-bold text-slate-500 group-hover:text-slate-800 transition-colors">
                    {label}
                </span>
            </div>
            <span className={`text-sm font-black tracking-tight ${green ? "text-emerald-600 flex items-center gap-2" : "text-slate-900"}`}>
                {green && <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>}
                {value}
            </span>
        </div>
    );
}

function ActivityItem({ icon, title, description }) {
    return (
        <div className="flex items-start gap-4 py-3.5 group cursor-default">
            <div className="h-11 w-11 shrink-0 rounded-2xl bg-slate-50 border border-slate-100 text-slate-400 flex items-center justify-center mt-0.5 group-hover:bg-emerald-50 group-hover:text-emerald-600 group-hover:border-emerald-100 transition-all duration-300 shadow-sm">
                {icon}
            </div>
            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-extrabold text-slate-800 truncate group-hover:text-emerald-700 transition-colors">
                    {title}
                </h3>
                <p className="text-[13px] font-medium text-slate-500 mt-0.5 leading-snug">
                    {description}
                </p>
            </div>
        </div>
    );
}