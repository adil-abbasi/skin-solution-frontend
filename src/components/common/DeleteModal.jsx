import { X, Trash2 } from "lucide-react";


export default function DeleteModal({

    open,
    title,
    message,
    onClose,
    onConfirm

}) {


    if(!open) return null;


    return (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">


            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">


                <div className="flex justify-between items-center mb-5">


                    <h2 className="text-xl font-bold">
                        {title}
                    </h2>


                    <button

                        onClick={onClose}

                        className="p-2 hover:bg-gray-100 rounded-lg"

                    >

                        <X size={20}/>

                    </button>


                </div>



                <p className="text-gray-600 mb-6">
                    {message}
                </p>



                <div className="flex justify-end gap-3">


                    <button

                        onClick={onClose}

                        className="px-5 py-2 rounded-xl bg-gray-100"

                    >

                        Cancel

                    </button>



                    <button

                        onClick={onConfirm}

                        className="px-5 py-2 rounded-xl bg-red-600 text-white flex items-center gap-2"

                    >

                        <Trash2 size={18}/>

                        Delete

                    </button>


                </div>


            </div>


        </div>

    );

}