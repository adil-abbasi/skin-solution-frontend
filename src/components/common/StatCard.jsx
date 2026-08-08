export default function StatCard({ title, value, icon, color = "emerald" }) {
    // Upgraded color dictionary matching the premium medical theme
    const styles = {
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
        teal: "bg-teal-50 text-teal-600 border-teal-200/60",
        amber: "bg-amber-50 text-amber-600 border-amber-200/60",
        blue: "bg-blue-50 text-blue-600 border-blue-200/60",
        green: "bg-green-50 text-green-600 border-green-200/60",
        yellow: "bg-yellow-50 text-yellow-600 border-yellow-200/60",
        red: "bg-rose-50 text-rose-600 border-rose-200/60",
        rose: "bg-rose-50 text-rose-600 border-rose-200/60",
    };

    // Safety fallback: prevents crashes if an undefined color is passed
    const activeStyle = styles[color] || styles.emerald;

    return (
        <div className="border border-slate-200/80 bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-default">
            <div>
                <div className="flex justify-between items-center mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {title}
                    </span>
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center border shadow-inner transition-transform duration-300 group-hover:scale-110 ${activeStyle}`}>
                        {icon}
                    </div>
                </div>

                <div className="flex items-baseline justify-between">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                        {value}
                    </h2>
                </div>
            </div>
        </div>
    );
}