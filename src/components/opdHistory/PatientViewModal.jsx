import {
    X,
    User,
    Stethoscope
} from "lucide-react";


export default function PatientViewModal({
    patient,
    onClose
}) {


    if(!patient)
        return null;



    return (

        <div className="
            fixed
            inset-0
            bg-black/40
            flex
            items-center
            justify-center
            z-50
        ">


            <div className="
                bg-white
                rounded-2xl
                shadow-xl
                w-full
                max-w-lg
                p-6
            ">


                <div className="
                    flex
                    justify-between
                    items-center
                    mb-5
                ">


                    <h2 className="
                        text-xl
                        font-bold
                        text-slate-800
                    ">

                        Patient Details

                    </h2>


                    <button
                        onClick={onClose}
                        className="
                            p-2
                            hover:bg-slate-100
                            rounded-lg
                        "
                    >

                        <X size={20}/>

                    </button>


                </div>




                <div className="space-y-4">


                    <div className="flex gap-3">

                        <User className="text-blue-600"/>

                        <div>

                            <p className="text-sm text-slate-500">
                                Patient
                            </p>

                            <p className="font-semibold">
                                {patient.patient_name}
                            </p>

                        </div>

                    </div>



                    <div className="flex gap-3">

                        <Stethoscope className="text-green-600"/>

                        <div>

                            <p className="text-sm text-slate-500">
                                Doctor
                            </p>

                            <p className="font-semibold">
                                {patient.doctor_name}
                            </p>

                        </div>

                    </div>



                    <div className="grid grid-cols-2 gap-4">


                        <div>

                            <p className="text-sm text-slate-500">
                                Token
                            </p>

                            <p className="font-bold">
                                #{patient.token_number}
                            </p>

                        </div>



                        <div>

                            <p className="text-sm text-slate-500">
                                Visit No
                            </p>

                            <p className="font-semibold">
                                {patient.visit_number}
                            </p>

                        </div>


                    </div>



                    <div className="grid grid-cols-2 gap-4">


                        <div>

                            <p className="text-sm text-slate-500">
                                Fee
                            </p>

                            <p>
                                Rs. {patient.consultation_fee}
                            </p>

                        </div>



                        <div>

                            <p className="text-sm text-slate-500">
                                Received
                            </p>

                            <p>
                                Rs. {patient.amount_received}
                            </p>

                        </div>


                    </div>



                    <div>

                        <p className="text-sm text-slate-500">
                            Status
                        </p>

                        <p className="font-semibold">
                            {patient.status}
                        </p>

                    </div>


                </div>



            </div>


        </div>

    );

}