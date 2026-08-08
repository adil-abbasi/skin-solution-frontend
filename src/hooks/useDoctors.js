import { useEffect, useState } from "react";
import api from "../api/axios";


export default function useDoctors(){

    const [doctors,setDoctors] = useState([]);
    const [loading,setLoading] = useState(true);



    const loadDoctors = async()=>{

        try{

            const response = await api.get("/doctors/");

            setDoctors(response.data || []);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };



    useEffect(()=>{

        loadDoctors();

    },[]);



    return {
    doctors,
    loading,
    loadDoctors
};

}