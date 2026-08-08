import {
    Users as UsersIcon,
    Plus,
    Pencil,
    UserX
} from "lucide-react";

import { useState } from "react";

import useUsers from "../hooks/useUsers";

import AddUserModal from "../components/users/AddUserModal";
import EditUserModal from "../components/users/EditUserModal";


export default function Users(){


   const {
    users,
    loading,
    actionLoading,
    createUser,
    updateUser,
    deleteUser
} = useUsers();



    const [showModal,setShowModal] = useState(false);

    const [selectedUser,setSelectedUser] = useState(null);




    return (

        <div className="
            p-4
            md:p-6
            space-y-6
        ">


            {/* Header */}

            <div className="
                flex
                flex-col
                md:flex-row
                md:justify-between
                md:items-center
                gap-4
            ">


                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                        text-slate-800
                    ">
                        User Management
                    </h1>


                    <p className="
                        text-slate-500
                    ">
                        Manage clinic staff accounts and permissions
                    </p>

                </div>




                <button

                    onClick={() => setShowModal(true)}

                    className="
                        flex
                        items-center
                        gap-2
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-5
                        py-3
                        rounded-xl
                        shadow
                    "

                >

                    <Plus size={18}/>

                    Add User

                </button>


            </div>







            {/* Users Table */}


            <div className="
                bg-white
                rounded-2xl
                border
                shadow-sm
                overflow-hidden
            ">


                <div className="
                    p-5
                    flex
                    items-center
                    gap-3
                    border-b
                    bg-slate-50
                ">


                    <UsersIcon
                        className="text-blue-600"
                    />


                    <h2 className="
                        font-semibold
                        text-slate-700
                    ">
                        System Users
                    </h2>


                </div>





                <div className="
                    overflow-x-auto
                ">


                    <table className="
                        w-full
                        min-w-[700px]
                    ">


                        <thead className="bg-slate-100">


                        <tr>


                            <th className="p-4 text-left">
                                Name
                            </th>


                            <th className="p-4 text-left">
                                Username
                            </th>


                            <th className="p-4 text-left">
                                Role
                            </th>


                            <th className="p-4 text-left">
                                Status
                            </th>


                            <th className="p-4 text-left">
                                Actions
                            </th>


                        </tr>


                        </thead>






                        <tbody>


                        {
                            loading ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="text-center p-6"
                                    >
                                        Loading users...
                                    </td>

                                </tr>


                            )


                            :

                            users.length === 0 ? (


                                <tr>

                                    <td
                                        colSpan="5"
                                        className="
                                            text-center
                                            p-6
                                            text-slate-500
                                        "
                                    >
                                        No users found
                                    </td>

                                </tr>


                            )


                            :


                            users.map(user=>(


                                <tr

                                    key={user.id}

                                    className="
                                        border-t
                                        hover:bg-slate-50
                                    "

                                >



                                    <td className="p-4">

                                        {user.full_name}

                                    </td>



                                    <td className="p-4">

                                        {user.username}

                                    </td>




                                    <td className="p-4">

                                        <span className="
                                            px-3
                                            py-1
                                            rounded-full
                                            bg-blue-100
                                            text-blue-700
                                            text-sm
                                        ">

                                            {user.role}

                                        </span>

                                    </td>





                                    <td className="p-4">


                                        {
                                            user.is_active ?


                                            <span className="
                                                text-green-600
                                                font-medium
                                            ">
                                                Active
                                            </span>


                                            :


                                            <span className="
                                                text-red-600
                                                font-medium
                                            ">
                                                Disabled
                                            </span>


                                        }


                                    </td>






                                    <td className="p-4">


                                        <div className="
                                            flex
                                            gap-2
                                        ">



                                            {/* Edit */}


                                            <button

                                                onClick={() =>
                                                    setSelectedUser(user)
                                                }

                                                className="
                                                    p-2
                                                    rounded-lg
                                                    bg-slate-100
                                                    hover:bg-slate-200
                                                "

                                            >

                                                <Pencil size={16}/>

                                            </button>






                                            {/* Disable */}


                                            {
                                                user.role !== "Admin" &&


                                                <button


                                                    onClick={() =>
                                                        deleteUser(user.id)
                                                    }


                                                    className="
                                                        p-2
                                                        rounded-lg
                                                        bg-red-100
                                                        text-red-600
                                                        hover:bg-red-200
                                                    "

                                                >

                                                    <UserX size={16}/>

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









            {/* Add User Modal */}


            {
                showModal &&


                <AddUserModal

    open={showModal}

    loading={actionLoading}

    onClose={() =>
        setShowModal(false)
    }

    onSubmit={async(data)=>{

        await createUser(data);

        setShowModal(false);

    }}

/>


            }







            {/* Edit User Modal */}



            {
                selectedUser &&


                <EditUserModal

    open={Boolean(selectedUser)}

    user={selectedUser}

    loading={actionLoading}

    onClose={() =>
        setSelectedUser(null)
    }

    onSubmit={async(id,data)=>{

        await updateUser(
            id,
            data
        );

        setSelectedUser(null);

    }}

/>
            }




        </div>

    );

}