import {
    Users,
    Clock3,
    CheckCircle2,
    Wallet
} from "lucide-react";

function Card({
    title,
    value,
    icon,
    color
}) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border p-5 flex justify-between items-center">

            <div>

                <p className="text-sm text-slate-500">
                    {title}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                    {value}
                </h2>

            </div>

            <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center ${color}`}
            >
                {icon}
            </div>

        </div>
    );
}

export default function QueueStats({

    total,

    waiting,

    completed,

    revenue

}) {

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

            <Card
                title="Today's Patients"
                value={total}
                icon={<Users size={28} className="text-white" />}
                color="bg-blue-600"
            />

            <Card
                title="Waiting"
                value={waiting}
                icon={<Clock3 size={28} className="text-white" />}
                color="bg-amber-500"
            />

            <Card
                title="Completed"
                value={completed}
                icon={<CheckCircle2 size={28} className="text-white" />}
                color="bg-green-600"
            />

            <Card
                title="Revenue"
                value={`Rs. ${revenue}`}
                icon={<Wallet size={28} className="text-white" />}
                color="bg-purple-600"
            />

        </div>

    );

}