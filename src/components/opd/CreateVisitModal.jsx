import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import api from "../../api/axios";
import useDoctors from "../../hooks/useDoctors";
import TokenSlip from "./TokenSlip";

export default function CreateVisitModal({
    open,
    patient,
    onClose
}) {

    const { doctors } = useDoctors();

    const [doctorId, setDoctorId] = useState("");

    const [consultationFee, setConsultationFee] = useState(1000);

    const [discount, setDiscount] = useState(0);

    const [amountReceived, setAmountReceived] = useState(1000);

    const [paymentMethod, setPaymentMethod] = useState("Cash");

    const [loading, setLoading] = useState(false);

    const [tokenData, setTokenData] = useState(null);

    // ==========================
    // Keyboard Navigation
    // ==========================

    const doctorRef = useRef(null);

    const discountRef = useRef(null);

    const amountRef = useRef(null);

    const paymentRef = useRef(null);

    const buttonRef = useRef(null);

    const handleEnter = (e, nextRef) => {

        if (e.key === "Enter") {

            e.preventDefault();

            nextRef.current?.focus();

        }

    };

    // ==========================
    // Selected Doctor
    // ==========================

    const selectedDoctor = doctors.find(

        doctor => doctor.id === Number(doctorId)

    );

    useEffect(() => {

        if (selectedDoctor) {

            setConsultationFee(

                selectedDoctor.consultation_fee || 0

            );

        }

    }, [selectedDoctor]);

    // ==========================
    // Calculations
    // ==========================

    const netAmount = Math.max(

        Number(consultationFee) -

        Number(discount),

        0

    );

    const returnAmount = Math.max(

        Number(amountReceived) -

        netAmount,

        0

    );

    const insufficientAmount =

        Number(amountReceived) < netAmount;

    if (!open) return null;

    // ==========================
    // Generate Visit
    // ==========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!doctorId) {

            toast.error("Please select a doctor.");

            return;

        }

        if (insufficientAmount) {

            toast.error("Amount received is less than payable amount.");

            return;

        }

        try {

            setLoading(true);

            const response = await api.post(

                "/opd/",

                {

                    patient_id: patient.id,

                    doctor_id: Number(doctorId),

                    consultation_fee: Number(consultationFee),

                    discount: Number(discount),

                    amount_received: Number(amountReceived),

                    payment_method: paymentMethod

                }

            );

            const token = await api.get(

                `/opd/${response.data.id}/print`

            );

            setTokenData(token.data);

            toast.success(

                "Token generated successfully."

            );

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data?.detail ||

                "Unable to create visit."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto p-6">

            <div className="relative mx-auto w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
                                {/* =========================================
                    Header
                ========================================== */}

                <div className="sticky top-0 z-20 flex items-center justify-between rounded-t-2xl border-b bg-white px-6 py-5">

                    <div>

                        <h2 className="text-2xl font-bold text-slate-800">
                            Create OPD Visit
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            SkinSolutions Dermatology Clinic
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 transition hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* =========================================
                    Body
                ========================================== */}

                <div className="p-6">

                    {/* Patient Summary */}

                    <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                        <div className="flex items-center justify-between">

                            <div>

                                <h3 className="text-xl font-semibold text-slate-800">

                                    {patient.title
                                        ? `${patient.title} ${patient.name}`
                                        : patient.name}

                                </h3>

                                <p className="mt-1 text-slate-500">

                                    {patient.gender}
                                    {" • "}
                                    {patient.age} Years

                                </p>

                                <p className="mt-1 text-slate-500">

                                    {patient.relation_type
                                        ? `${patient.relation_type} ${patient.father_name}`
                                        : patient.father_name}

                                </p>

                            </div>

                            <div className="rounded-xl bg-white px-4 py-3 text-center shadow-sm">

                                <p className="text-xs uppercase tracking-wide text-slate-500">
                                    Patient ID
                                </p>

                                <p className="font-semibold text-slate-800">

                                    {patient.id}

                                </p>

                            </div>

                        </div>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* Doctor */}

                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">

                                Consulting Doctor

                            </label>

                            <select

                                ref={doctorRef}

                                required

                                value={doctorId}

                                onChange={(e) =>
                                    setDoctorId(e.target.value)
                                }

                                onKeyDown={(e) =>
                                    handleEnter(e, discountRef)
                                }

                                className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

                            >

                                <option value="">
                                    Select Doctor
                                </option>

                                {doctors.map((doctor) => (

                                    <option
                                        key={doctor.id}
                                        value={doctor.id}
                                    >

                                        {doctor.name}

                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Consultation Fee */}

                        <div className="grid grid-cols-2 gap-5">

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">

                                    Consultation Fee

                                </label>

                                <input

                                    type="number"

                                    readOnly

                                    value={consultationFee}

                                    className="w-full rounded-xl border border-slate-200 bg-slate-100 p-3 font-medium text-slate-700"

                                />

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">

                                    Discount (Rs.)

                                </label>

                                <input

                                    ref={discountRef}

                                    type="number"

                                    min="0"

                                    value={discount}

                                    onChange={(e) =>
                                        setDiscount(e.target.value)
                                    }

                                    onKeyDown={(e) =>
                                        handleEnter(e, amountRef)
                                    }

                                    className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

                                />

                            </div>

                        </div>
                                                {/* =========================================
                            Payment Details
                        ========================================== */}

                        <div className="grid grid-cols-2 gap-5">

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">

                                    Amount Received (Rs.)

                                </label>

                                <input

                                    ref={amountRef}

                                    type="number"

                                    min="0"

                                    value={amountReceived}

                                    onChange={(e) =>
                                        setAmountReceived(e.target.value)
                                    }

                                    onKeyDown={(e) =>
                                        handleEnter(e, paymentRef)
                                    }

                                    className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

                                />

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">

                                    Payment Method

                                </label>

                                <select

                                    ref={paymentRef}

                                    value={paymentMethod}

                                    onChange={(e) =>
                                        setPaymentMethod(e.target.value)
                                    }

                                    onKeyDown={(e) =>
                                        handleEnter(e, buttonRef)
                                    }

                                    className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

                                >

                                    <option value="Cash">Cash</option>

                                    <option value="Card">Card</option>

                                    <option value="JazzCash">JazzCash</option>

                                    <option value="EasyPaisa">EasyPaisa</option>

                                </select>

                            </div>

                        </div>

                        {/* =========================================
                            Payment Summary
                        ========================================== */}

                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">

                            <h3 className="mb-4 text-lg font-semibold text-slate-800">

                                Payment Summary

                            </h3>

                            <div className="space-y-3">

                                <div className="flex justify-between">

                                    <span className="text-slate-600">

                                        Consultation Fee

                                    </span>

                                    <span className="font-medium">

                                        Rs. {consultationFee}

                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-slate-600">

                                        Discount

                                    </span>

                                    <span className="font-medium text-red-600">

                                        - Rs. {discount}

                                    </span>

                                </div>

                                <hr />

                                <div className="flex justify-between text-lg font-semibold">

                                    <span>

                                        Net Amount

                                    </span>

                                    <span>

                                        Rs. {netAmount}

                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-slate-600">

                                        Amount Received

                                    </span>

                                    <span>

                                        Rs. {amountReceived}

                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-slate-600">

                                        Return Amount

                                    </span>

                                    <span className="font-semibold text-green-600">

                                    Rs. {returnAmount}

                                    </span>

                                </div>

                            </div>

                            {insufficientAmount && (

                                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">

                                    <p className="text-sm font-medium text-red-600">

                                        Amount received is less than the payable amount.

                                    </p>

                                </div>

                            )}

                        </div>

                        {/* =========================================
                            Footer Button
                        ========================================== */}

                        <div className="sticky bottom-0 border-t bg-white pt-5">

                            <button

                                ref={buttonRef}

                                type="submit"

                                disabled={loading || insufficientAmount}

                                className="w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"

                            >

                                {loading
                                    ? "Generating Token..."
                                    : "Generate Token"}

                            </button>

                        </div>

                    </form>

                </div>
                                {/* Token Slip */}

                <TokenSlip
                    open={Boolean(tokenData)}
                    data={tokenData}
                    onClose={() => {
                        setTokenData(null);
                        onClose();
                    }}
                />

            </div>

        </div>

    );
}