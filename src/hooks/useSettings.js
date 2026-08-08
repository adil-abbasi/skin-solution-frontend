import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import settingsService from "../services/settingsService";


export default function useSettings(){

    const [settings,setSettings] = useState({
        clinic_name:"",
        phone:"",
        address:"",
        footer_text:"",
        currency:"PKR",
        default_fee:0,
        show_doctor:true,
        show_patient:true,
        auto_reset_token:true
    });


    const [loading,setLoading] = useState(false);



    const loadSettings = async()=>{

        try{

            const data = await settingsService.getSettings();

            setSettings(data);

        }
        catch(error){

            console.error(error);

            toast.error(
                "Failed to load settings"
            );

        }

    };



    useEffect(()=>{

        loadSettings();

    },[]);




    const updateField=(field,value)=>{

        setSettings(prev=>({

            ...prev,

            [field]:value

        }));

    };




    const saveSettings=async()=>{

        try{

            setLoading(true);


            await settingsService.updateSettings(
                settings
            );


            toast.success(
                "Settings saved successfully"
            );


        }
        catch(error){

            console.error(error);

            toast.error(
                "Failed to save settings"
            );

        }
        finally{

            setLoading(false);

        }

    };



    return {

        settings,

        loading,

        updateField,

        saveSettings

    };

}