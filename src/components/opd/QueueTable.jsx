import {
    Eye,
    Printer,
    Ban,
    CheckCircle,
} from "lucide-react";


export default function QueueTable({

    visits,

    loading,

    cancelVisit,

    changeStatus,

    viewPatient,

    reprintToken,

}) {



    if(loading){

        return (

            <div className="
                bg-white
                rounded-2xl
                border
                p-10
                text-center
                text-slate-500
            ">

                Loading today's visits...

            </div>

        );

    }





    if(!visits.length){

        return (

            <div className="
                bg-white
                rounded-2xl
                border
                p-10
                text-center
                text-slate-500
            ">

                No patients in queue.

            </div>

        );

    }





    const statusStyle=(status)=>{


        switch(status){


            case "Waiting":

                return "bg-yellow-100 text-yellow-700";


            case "Completed":

                return "bg-green-100 text-green-700";


            case "Cancelled":

                return "bg-red-100 text-red-700";


            default:

                return "bg-slate-100 text-slate-700";


        }

    };





    return (

        <div className="
            bg-white
            rounded-2xl
            border
            shadow-sm
            overflow-hidden
        ">


            <div className="overflow-x-auto">


            <table className="w-full">


                <thead className="bg-slate-100">


                    <tr>


                        <th className="px-6 py-4 text-left">
                            Token
                        </th>


                        <th className="px-6 py-4 text-left">
                            Patient
                        </th>


                        <th className="px-6 py-4 text-left">
                            Doctor
                        </th>


                        <th className="px-6 py-4 text-center">
                            Fee
                        </th>


                        <th className="px-6 py-4 text-center">
                            Status
                        </th>


                        <th className="px-6 py-4 text-center">
                            Actions
                        </th>


                    </tr>


                </thead>




                <tbody>


                {
                    visits.map((visit)=>(


                    <tr

                        key={visit.id}

                        className="
                            border-t
                            hover:bg-slate-50
                        "

                    >



                        <td className="px-6 py-4">

                            <span className="
                                text-xl
                                font-bold
                                text-blue-600
                            ">

                                #{visit.token_number}

                            </span>

                        </td>





                        <td className="px-6 py-4">

                            <p className="
                                font-semibold
                            ">

                                {
                                    visit.patient?.name ||
                                    visit.patient_name ||
                                    "N/A"
                                }

                            </p>


                        </td>





                        <td className="px-6 py-4">


                            {
                                visit.doctor?.name ||
                                visit.doctor_name ||
                                "N/A"
                            }


                        </td>





                        <td className="
                            px-6
                            py-4
                            text-center
                        ">

                            Rs. {

                                visit.amount_received || 0

                            }

                        </td>





                        <td className="
                            px-6
                            py-4
                            text-center
                        ">


                            <span className={`
                                px-3
                                py-1
                                rounded-full
                                text-sm
                                font-semibold
                                ${statusStyle(
                                    visit.status
                                )}
                            `}>

                                {visit.status}

                            </span>


                        </td>





                        <td className="
                            px-6
                            py-4
                        ">


                        <div className="
                            flex
                            justify-center
                            gap-2
                        ">




                            {/* VIEW */}

                            <button

                                onClick={()=>
                                    viewPatient?.(visit)
                                }

                                title="View Patient"

                                className="
                                    p-2
                                    rounded-lg
                                    bg-blue-100
                                    text-blue-600
                                    hover:bg-blue-200
                                "

                            >

                                <Eye size={18}/>

                            </button>







                            {/* COMPLETE */}

                            {
                            visit.status==="Waiting" &&

                            <button

                                onClick={()=>
                                    changeStatus?.(
                                        visit
                                    )
                                }

                                title="Complete OPD"

                                className="
                                    p-2
                                    rounded-lg
                                    bg-green-100
                                    text-green-600
                                    hover:bg-green-200
                                "

                            >

                                <CheckCircle size={18}/>

                            </button>

                            }







                            {/* REPRINT */}

                            <button

                                onClick={()=>
                                    reprintToken?.(
                                        visit
                                    )
                                }

                                title="Reprint Token"

                                className="
                                    p-2
                                    rounded-lg
                                    bg-slate-100
                                    text-slate-700
                                    hover:bg-slate-200
                                "

                            >

                                <Printer size={18}/>

                            </button>







                            {/* CANCEL */}

                            {
                            visit.status !== "Cancelled" &&

                            <button

                                onClick={()=>
                                    cancelVisit?.(
                                        visit
                                    )
                                }


                                title="Cancel Visit"


                                className="
                                    p-2
                                    rounded-lg
                                    bg-red-100
                                    text-red-600
                                    hover:bg-red-200
                                "

                            >

                                <Ban size={18}/>

                            </button>

                            }



                        </div>


                        </td>



                    </tr>


                    ))
                }


                </tbody>



            </table>


            </div>


        </div>

    );

}