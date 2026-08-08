import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import userService from "../services/userService";


export default function useUsers() {


    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(false);

    const [actionLoading, setActionLoading] = useState(false);




    const loadUsers = async () => {


        try {


            setLoading(true);


            const response = await userService.getUsers();



            const data =
                response?.data
                ??
                response;



            setUsers(
                Array.isArray(data)
                ?
                data
                :
                []
            );



        } catch(error) {


            console.error(
                "Load users error:",
                error
            );


            toast.error(
                error.response?.data?.detail ||
                "Failed to load users"
            );


        } finally {


            setLoading(false);


        }

    };






    useEffect(()=>{


        loadUsers();


    }, []);







    const createUser = async(data)=>{


        try {


            setActionLoading(true);



            await userService.createUser(data);



            toast.success(
                "User created successfully"
            );



            await loadUsers();



        } catch(error) {


            console.error(
                "Create user error:",
                error
            );


            toast.error(
                error.response?.data?.detail ||
                "Unable to create user"
            );



        } finally {


            setActionLoading(false);


        }

    };







    const updateUser = async(
        id,
        data
    )=>{


        try {


            setActionLoading(true);



            await userService.updateUser(
                id,
                data
            );



            toast.success(
                "User updated successfully"
            );



            await loadUsers();



        } catch(error) {


            console.error(
                "Update user error:",
                error
            );



            toast.error(
                error.response?.data?.detail ||
                "Update failed"
            );



        } finally {


            setActionLoading(false);


        }

    };









    const deleteUser = async(id)=>{


        try {


            setActionLoading(true);



            await userService.deleteUser(id);



            toast.success(
                "User disabled successfully"
            );



            await loadUsers();



        } catch(error) {


            console.error(
                "Delete user error:",
                error
            );



            toast.error(
                error.response?.data?.detail ||
                "Delete failed"
            );



        } finally {


            setActionLoading(false);


        }

    };








    return {


        users,

        loading,

        actionLoading,


        createUser,

        updateUser,

        deleteUser,


        refresh: loadUsers


    };


}