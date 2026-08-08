import {
    X,
    Printer
} from "lucide-react";


export default function TokenPrintModal({
    data,
    onClose
}) {


    if(!data)
        return null;



    const printToken=()=>{

        window.print();

    };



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
                p-8
                w-full
                max-w-sm
                text-center
            ">


                <div className="
                    flex
                    justify-between
                    mb-5
                ">


                    <h2 className="
                        font-bold
                        text-xl
                    ">

                        Token Slip

                    </h2>


                    <button
                        onClick={onClose}
                    >

                        <X/>

                    </button>


                </div>




                <div className="space-y-3">


                    <h1 className="
                        text-3xl
                        font-bold
                    ">

                        #{data.token_number}

                    </h1>


                    <p>
                        {data.patient_name}
                    </p>


                    <p>
                        Doctor:
                        <b>
                            {" "}
                            {data.doctor_name}
                        </b>
                    </p>



                    <p>
                        Date:
                        {" "}
                        {data.visit_date}
                    </p>


                </div>




                <button

                    onClick={printToken}

                    className="
                        mt-6
                        w-full
                        bg-blue-600
                        text-white
                        py-3
                        rounded-xl
                        flex
                        justify-center
                        gap-2
                    "

                >

                    <Printer size={18}/>

                    Print


                </button>



            </div>


        </div>

    );

}