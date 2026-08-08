import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";


export default function EditUserModal({
    user,
    open = true,
    onClose,
    onSubmit,
    loading = false
}) {


    const initialForm = {

        username: "",
        full_name: "",
        role: "Receptionist",
        is_active: true

    };



    const [form,setForm] = useState(initialForm);





    useEffect(()=>{


        if(user){


            setForm({

                username: user.username || "",

                full_name: user.full_name || "",

                role: user.role || "Receptionist",

                is_active:
                    user.is_active ?? true

            });


        }



    },[user]);







    if(!open || !user)
        return null;








    const handleChange=(e)=>{


        const {
            name,
            value
        } = e.target;



        setForm(prev=>({

            ...prev,

            [name]: value

        }));


    };









    const submit=async(e)=>{


        e.preventDefault();



        if(
            !form.username ||
            !form.full_name
        ){

            return;

        }



        await onSubmit(

            user.id,

            form

        );


    };








    return (

        <div
            className="
                fixed
                inset-0
                bg-black/40
                backdrop-blur-sm
                flex
                items-center
                justify-center
                z-50
                p-4
            "
        >



            <div
                className="
                    bg-white
                    w-full
                    max-w-md
                    rounded-2xl
                    shadow-xl
                    overflow-hidden
                "
            >





                {/* Header */}

                <div
                    className="
                        flex
                        justify-between
                        items-center
                        p-5
                        border-b
                    "
                >


                    <h2
                        className="
                            text-xl
                            font-bold
                            text-slate-800
                        "
                    >
                        Edit User
                    </h2>



                    <button

                        type="button"

                        onClick={onClose}

                        className="
                            p-2
                            rounded-lg
                            hover:bg-slate-100
                        "

                    >

                        <X size={20}/>

                    </button>



                </div>








                <form

                    onSubmit={submit}

                    className="
                        p-5
                        space-y-4
                    "

                >




                    <input

                        name="full_name"

                        value={form.full_name}

                        onChange={handleChange}

                        placeholder="Full Name"

                        className="input"

                        required

                    />







                    <input

                        name="username"

                        value={form.username}

                        onChange={handleChange}

                        placeholder="Username"

                        className="input"

                        required

                    />








                    <select

                        name="role"

                        value={form.role}

                        onChange={handleChange}

                        className="input"

                    >


                        <option value="Admin">
                            Admin
                        </option>


                        <option value="Receptionist">
                            Receptionist
                        </option>


                    </select>









                    <div
                        className="
                            flex
                            justify-between
                            items-center
                            bg-slate-50
                            p-4
                            rounded-xl
                        "
                    >


                        <span
                            className="
                                text-slate-700
                                font-medium
                            "
                        >
                            Active User
                        </span>



                        <input

                            type="checkbox"

                            checked={form.is_active}

                            onChange={(e)=>

                                setForm(prev=>({

                                    ...prev,

                                    is_active:
                                        e.target.checked

                                }))

                            }

                            className="
                                w-5
                                h-5
                            "

                        />


                    </div>









                    <button


                        disabled={loading}


                        className="
                            w-full
                            flex
                            justify-center
                            items-center
                            gap-2
                            bg-blue-600
                            hover:bg-blue-700
                            disabled:bg-blue-300
                            text-white
                            py-3
                            rounded-xl
                            transition
                        "


                    >


                        <Save size={18}/>


                        {
                            loading
                            ?
                            "Updating..."
                            :
                            "Update User"
                        }



                    </button>





                </form>





            </div>





        </div>

    );

}