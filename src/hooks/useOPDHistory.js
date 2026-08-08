import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import OPDHistoryService from "../services/opdHistoryService";
import api from "../api/axios";


export default function useOPDHistory() {


    const [loading, setLoading] = useState(false);

    const [records, setRecords] = useState([]);
    const [summary, setSummary] = useState({});
    const [pagination, setPagination] = useState({});


    const [period, setPeriod] = useState("today");
    const [search, setSearch] = useState("");

    const [doctorId, setDoctorId] = useState("");
    const [status, setStatus] = useState("");

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);



    const loadHistory = useCallback(async()=>{

        try{

            setLoading(true);


            const data =
            await OPDHistoryService.getHistory({

                period,

                search: search || undefined,

                doctor_id:
                    doctorId || undefined,

                status:
                    status || undefined,


                start_date:
                    period==="custom"
                    ? startDate
                    : undefined,


                end_date:
                    period==="custom"
                    ? endDate
                    : undefined,


                page,

                page_size: pageSize,

            });


            setRecords(
                data.records || []
            );


            setSummary(
                data.summary || {}
            );


            setPagination(
                data.pagination || {}
            );


        }
        catch(error){

            console.error(error);

            toast.error(
                error.response?.data?.detail ||
                "Unable to load OPD history"
            );

        }
        finally{

            setLoading(false);

        }


    },[
        period,
        search,
        doctorId,
        status,
        startDate,
        endDate,
        page,
        pageSize
    ]);



    useEffect(()=>{

        loadHistory();

    },[loadHistory]);




    const refresh=()=>{

        loadHistory();

    };





    // CANCEL VISIT

    const cancelVisit = async(id)=>{


        await api.post(

            `/opd/${id}/cancel`,

            null,

            {
                params:{
                    reason:
                    "Cancelled from OPD History"
                }
            }

        );


        toast.success(
            "Visit cancelled"
        );

    };





    // REPRINT TOKEN

    const reprintToken = async(id)=>{


        const response =
        await api.get(
            `/opd/${id}/reprint`
        );


        return response.data;

    };




    return {


        loading,


        records,
        summary,
        pagination,


        period,
        setPeriod,


        search,
        setSearch,


        doctorId,
        setDoctorId,


        status,
        setStatus,


        startDate,
        setStartDate,


        endDate,
        setEndDate,


        page,
        setPage,


        pageSize,
        setPageSize,


        refresh,


        // IMPORTANT
        cancelVisit,
        reprintToken

    };


}