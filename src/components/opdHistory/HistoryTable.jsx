import {
    Eye,
    Printer,
    Ban,
    UserRound,
    Stethoscope,
} from "lucide-react";

export default function HistoryTable({
    loading,
    records,
    onView,
    onPrint,
    onCancel,
}) {

    const getStatusBadge = (status) => {

        switch (status) {

            case "Completed":
                return "bg-emerald-100 text-emerald-700";

            case "Waiting":
                return "bg-amber-100 text-amber-700";

            case "Cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-slate-100 text-slate-700";

        }

    };

    if (loading) {

        return (

            <div className="rounded-2xl border bg-white p-10">

                <div className="flex items-center justify-center">

                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>

                </div>

                <p className="mt-5 text-center text-slate-500">
                    Loading OPD History...
                </p>

            </div>

        );

    }

    if (!records.length) {

        return (

            <div className="rounded-2xl border bg-white py-20 text-center">

                <UserRound
                    size={60}
                    className="mx-auto text-slate-300"
                />

                <h2 className="mt-5 text-xl font-semibold text-slate-700">
                    No OPD History Found
                </h2>

                <p className="mt-2 text-slate-500">
                    No visits are available for the selected filters.
                </p>

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="sticky top-0 bg-slate-100">

                        <tr>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Token
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Visit No
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Patient
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Doctor
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Date
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Fee
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Received
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold">
                                Status
                            </th>

                            <th className="px-5 py-4 text-center text-sm font-semibold">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {records.map((visit) => (

                            <tr
                                key={visit.id}
                                className="border-t hover:bg-slate-50 transition"
                            >

                                <td className="px-5 py-4">

                                    <span className="rounded-full bg-blue-100 px-3 py-1 font-bold text-blue-700">

                                        #{visit.token_number}

                                    </span>

                                </td>

                                <td className="px-5 py-4 font-medium text-slate-700">

                                    {visit.visit_number}

                                </td>

                                <td className="px-5 py-4">

                                    <div>

                                        <div className="font-semibold">

                                            {visit.patient_name}

                                        </div>

                                    </div>

                                </td>

                                <td className="px-5 py-4">

                                    <div className="flex items-center gap-2">

                                        <Stethoscope
                                            size={15}
                                            className="text-blue-600"
                                        />

                                        {visit.doctor_name}

                                    </div>

                                </td>

                                <td className="px-5 py-4">

                                    <div>

                                        <div>

                                            {visit.visit_date}

                                        </div>

                                        <div className="text-xs text-slate-500">

                                            {visit.visit_time}

                                        </div>

                                    </div>

                                </td>

                                <td className="px-5 py-4">

                                    Rs. {visit.consultation_fee}

                                </td>

                                <td className="px-5 py-4 font-semibold text-green-600">

                                    Rs. {visit.amount_received}

                                </td>

                                <td className="px-5 py-4">

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadge(
                                            visit.status
                                        )}`}
                                    >

                                        {visit.status}

                                    </span>

                                </td>

                                <td className="px-5 py-4">

                                    <div className="flex justify-center gap-2">

                                        <button
onClick={() => onView(visit)}
className="rounded-lg p-2 hover:bg-slate-100"
title="View Patient"
>
<Eye size={18}/>
</button>

                                        <button

onClick={() => onPrint(visit)}

className="
rounded-lg
p-2
text-blue-600
hover:bg-blue-100
"

title="Reprint Token"

>

<Printer size={18}/>

</button>   

                                        <button

onClick={() => onCancel(visit)}

className="
rounded-lg
p-2
text-red-600
hover:bg-red-100
"

title="Cancel Visit"

>

<Ban size={18}/>

</button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}