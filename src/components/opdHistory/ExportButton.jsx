import {
    Download,
    FileSpreadsheet,
} from "lucide-react";

import api from "../../api/axios";
import toast from "react-hot-toast";


export default function ExportButton({
    filters = {},
}) {


    const handleExport = async () => {

        try {

            const response = await api.get(
                "/export/opd-history",
                {
                    params: filters,

                    responseType: "blob",
                }
            );


            const url = window.URL.createObjectURL(
                new Blob([
                    response.data
                ])
            );


            const link = document.createElement("a");

            link.href = url;

            link.download =
                `OPD_History_${new Date().toISOString().slice(0,10)}.xlsx`;


            document.body.appendChild(link);

            link.click();


            link.remove();

            window.URL.revokeObjectURL(url);


            toast.success(
                "Excel exported successfully."
            );


        } catch(error){

            console.error(error);


            toast.error(
                "Unable to export OPD history."
            );

        }

    };


    return (

        <button

            onClick={handleExport}

            className="
            flex items-center gap-2
            rounded-xl
            bg-green-600
            px-5 py-3
            font-semibold
            text-white
            transition
            hover:bg-green-700
            "

        >

            <FileSpreadsheet size={18}/>

            Export Excel

            <Download size={16}/>

        </button>

    );

}