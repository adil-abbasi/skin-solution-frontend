import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";


export default function HistoryPagination({
    pagination = {},
    page,
    setPage,
}) {

    const {
        total_pages = 1,
        total_records = 0,
    } = pagination;


    if (total_records === 0) {
        return null;
    }


    const generatePages = () => {

        const pages = [];

        const start = Math.max(
            1,
            page - 2
        );

        const end = Math.min(
            total_pages,
            page + 2
        );


        for (let i = start; i <= end; i++) {

            pages.push(i);

        }

        return pages;

    };


    return (

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">


            {/* Records */}

            <div className="text-sm text-slate-500">

                Showing page{" "}

                <span className="font-semibold text-slate-700">
                    {page}
                </span>

                {" "}of{" "}

                <span className="font-semibold text-slate-700">
                    {total_pages}
                </span>

                {" "}•

                Total Records:

                <span className="ml-1 font-semibold text-slate-700">
                    {total_records}
                </span>

            </div>



            {/* Pagination Buttons */}

            <div className="flex items-center gap-2">


                <button

                    disabled={page <= 1}

                    onClick={() =>
                        setPage(page - 1)
                    }

                    className="
                    flex items-center gap-1
                    rounded-xl border px-3 py-2
                    text-sm font-medium
                    hover:bg-slate-100
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    "
                >

                    <ChevronLeft size={16}/>

                    Previous

                </button>



                {
                    generatePages().map((item)=>(

                        <button

                            key={item}

                            onClick={() =>
                                setPage(item)
                            }

                            className={`

                            h-10 w-10 rounded-xl text-sm font-semibold

                            ${
                                page === item

                                ? 
                                "bg-blue-600 text-white"

                                :

                                "border hover:bg-slate-100"

                            }

                            `}

                        >

                            {item}

                        </button>

                    ))
                }



                <button

                    disabled={page >= total_pages}

                    onClick={() =>
                        setPage(page + 1)
                    }

                    className="
                    flex items-center gap-1
                    rounded-xl border px-3 py-2
                    text-sm font-medium
                    hover:bg-slate-100
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    "

                >

                    Next

                    <ChevronRight size={16}/>

                </button>


            </div>


        </div>

    );

}