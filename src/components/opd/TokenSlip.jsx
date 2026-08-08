// src/components/opd/TokenSlip.jsx

import { X, Printer } from "lucide-react";

export default function TokenSlip({
    open,
    data,
    onClose
}) {

    if (!open || !data) return null;

    const printToken = () => {
        window.print();
    };

    const patientTitle =
        data.gender === "Male"
            ? "Mr."
            : "Ms.";

    const relation =
        data.gender === "Male"
            ? "S/O"
            : "D/O";

    const formattedDate = data.visit_date
        ? new Date(data.visit_date).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
          })
        : "-";

    const formattedTime = data.visit_time
        ? new Date(`1970-01-01T${data.visit_time}`).toLocaleTimeString(
              [],
              {
                  hour: "2-digit",
                  minute: "2-digit",
              }
          )
        : "-";

    return (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 print:bg-white">

            <div
                id="token-slip"
                className="w-[300px] bg-white rounded-xl shadow-2xl overflow-hidden print:w-[80mm] print:shadow-none print:rounded-none"
            >

                {/* Header */}
                <div className="flex justify-between items-center px-4 py-3 border-b print:hidden">

                    <h2 className="font-semibold text-gray-800">
                        OPD Token
                    </h2>

                    <button onClick={onClose}>
                        <X size={18}/>
                    </button>

                </div>

                {/* Clinic Header */}

                <div className="text-center px-4 pt-4 pb-3 border-b">

                    <h1 className="text-2xl font-black tracking-wide uppercase">
                        SkinSolutions
                    </h1>

                    <p className="text-xs text-gray-500">
                        Skin & Aesthetic Clinic
                    </p>

                    <p className="text-[11px] text-gray-400 mt-1">
                        OPD TOKEN
                    </p>

                </div>

                {/* Token */}

                <div className="text-center py-4 border-b">

                    <p className="text-xs tracking-widest text-gray-500">
                        TOKEN NO
                    </p>

                    <h1 className="text-6xl font-black leading-none mt-1">
                        {data.token_number}
                    </h1>

                </div>

                {/* Patient Details */}

                <div className="px-4 py-3 text-sm space-y-2">

                    <div className="font-bold text-base">
                        {patientTitle} {data.patient_name}
                    </div>

                    <div className="text-gray-700">
                        <strong>{relation}</strong>{" "}
                        {data.father_name || "-"}
                    </div>

                    <div className="flex justify-between">

                        <span>
                            <strong>Age:</strong>{" "}
                            {data.age} Years
                        </span>

                        <span>
                            <strong>{data.gender}</strong>
                        </span>

                    </div>

                    <hr/>

                    <div className="flex justify-between">

                        <span>
                            <strong>Dr.</strong>{" "}
                            {data.doctor_name}
                        </span>

                        <span>
                            <strong>Rs. {data.consultation_fee}</strong>
                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span>
                            {formattedDate}
                        </span>

                        <span>
                            {formattedTime}
                        </span>

                    </div>

                    <hr/>

                    <div className="text-center">

                        <p className="text-[11px] text-gray-500">
                            Visit No.
                        </p>

                        <p className="font-semibold text-xs break-all">
                            {data.visit_number}
                        </p>

                    </div>

                </div>

                {/* Footer */}

                <div className="border-t px-4 py-3 text-center">

                    <p className="text-[11px] text-gray-600">
                        Please wait for your turn.
                    </p>

                    <p className="text-[10px] text-gray-400 mt-1">
                        Thank you for choosing SkinSolutions
                    </p>

                    <p className="text-[10px] text-gray-500 mt-2">
                        Developed by <strong>Adil Abbasi</strong>
                    </p>

                </div>

                {/* Print Button */}

                <div className="p-4 pt-0 print:hidden">

                    <button
                        onClick={printToken}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2.5 flex justify-center items-center gap-2 transition-all"
                    >
                        <Printer size={18}/>
                        Print Token
                    </button>

                </div>

            </div>

        </div>

    );

}