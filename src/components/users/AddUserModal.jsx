import { X } from "lucide-react";
import { useState } from "react";


export default function AddUserModal({
    open,
    onClose,
    onSubmit,
    loading = false
}) {


    const initialForm = {

        username: "",
        password: "",
        full_name: "",
        role: "Receptionist"

    };



    const [form,setForm] = useState(initialForm);




    if(!open) return null;





    const handleChange = (e)=>{


        setForm({

            ...form,

            [e.target.name]: e.target.value

        });


    };







    const submit = async(e)=>{


        e.preventDefault();



        if(!form.username ||
           !form.password ||
           !form.full_name
        ){

            return;

        }



        await onSubmit(form);



        setForm(initialForm);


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
                    rounded-2xl
                    w-full
                    max-w-md
                    shadow-xl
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
                        Add New User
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

                        placeholder="Full Name"

                        value={form.full_name}

                        onChange={handleChange}

                        className="input"

                        required

                    />






                    <input

                        name="username"

                        placeholder="Username"

                        value={form.username}

                        onChange={handleChange}

                        className="input"

                        required

                    />







                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        value={form.password}

                        onChange={handleChange}

                        className="input"

                        required

                    />







                    <select

                        name="role"

                        value={form.role}

                        onChange={handleChange}

                        className="input"

                    >


                        <option value="Receptionist">
                            Receptionist
                        </option>



                        <option value="Admin">
                            Admin
                        </option>


                    </select>









                    <button

                        disabled={loading}

                        className="
                            w-full
                            bg-blue-600
                            hover:bg-blue-700
                            disabled:bg-blue-300
                            text-white
                            py-3
                            rounded-xl
                            font-medium
                            transition
                        "

                    >


                        {
                            loading
                            ?
                            "Creating..."
                            :
                            "Create User"
                        }


                    </button>




                </form>



            </div>



        </div>

    );

}