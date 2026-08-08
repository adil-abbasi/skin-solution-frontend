import { X } from "lucide-react";


export default function PatientDetailsModal({
    open,
    patient,
    onClose
}) {


    if (!open || !patient) return null;


    return (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">


            <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">


                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-bold text-slate-800">
                        Patient Details
                    </h2>


                    <button

                        onClick={onClose}

                        className="p-2 rounded-lg hover:bg-gray-100"

                    >

                        <X size={20}/>

                    </button>


                </div>



                <div className="space-y-4">


                    <Info
                        label="Patient Code"
                        value={patient.patient_code}
                    />


                    <Info
                        label="Name"
                        value={patient.name}
                    />


                    <Info
                        label="Father / Husband"
                        value={patient.father_name}
                    />


                    <Info
                        label="Age"
                        value={patient.age}
                    />


                    <Info
                        label="Gender"
                        value={patient.gender}
                    />


                    <Info
                        label="Phone"
                        value={patient.phone}
                    />


                    <Info
                        label="CNIC"
                        value={patient.cnic}
                    />


                    <Info
                        label="Address"
                        value={patient.address}
                    />


                </div>


            </div>


        </div>

    );

}



function Info({label,value}) {


    return (

        <div className="flex justify-between border-b pb-2">


            <span className="text-gray-500">
                {label}
            </span>


            <span className="font-medium text-right">
                {value || "-"}
            </span>


        </div>

    );

}