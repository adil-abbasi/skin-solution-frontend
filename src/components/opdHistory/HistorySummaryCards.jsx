import {
    Users,
    Clock3,
    CheckCircle2,
    XCircle,
    Wallet,
} from "lucide-react";

export default function HistorySummaryCards({
    summary = {},
}) {

    const cards = [
        {
            title: "Total Patients",
            value: summary.total_patients ?? 0,
            icon: Users,
            bg: "bg-blue-50",
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
        },
        {
            title: "Waiting",
            value: summary.waiting ?? 0,
            icon: Clock3,
            bg: "bg-amber-50",
            iconBg: "bg-amber-100",
            iconColor: "text-amber-600",
        },
        {
            title: "Completed",
            value: summary.completed ?? 0,
            icon: CheckCircle2,
            bg: "bg-emerald-50",
            iconBg: "bg-emerald-100",
            iconColor: "text-emerald-600",
        },
        {
            title: "Cancelled",
            value: summary.cancelled ?? 0,
            icon: XCircle,
            bg: "bg-red-50",
            iconBg: "bg-red-100",
            iconColor: "text-red-600",
        },
        {
            title: "Revenue",
            value: `Rs. ${(summary.total_revenue ?? 0).toLocaleString()}`,
            icon: Wallet,
            bg: "bg-violet-50",
            iconBg: "bg-violet-100",
            iconColor: "text-violet-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">

            {cards.map((card) => {

                const Icon = card.icon;

                return (

                    <div
                        key={card.title}
                        className={`${card.bg} rounded-2xl border border-slate-200 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
                    >

                        <div className="flex items-start justify-between">

                            <div>

                                <p className="text-sm font-medium text-slate-500">
                                    {card.title}
                                </p>

                                <h2 className="mt-3 text-3xl font-bold text-slate-800">
                                    {card.value}
                                </h2>

                            </div>

                            <div
                                className={`${card.iconBg} rounded-xl p-3`}
                            >
                                <Icon
                                    size={24}
                                    className={card.iconColor}
                                />
                            </div>

                        </div>

                    </div>

                );

            })}

        </div>
    );
}