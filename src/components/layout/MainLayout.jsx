import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {

    return (

        <div className="flex h-screen overflow-hidden bg-slate-50">


            {/* Sidebar */}

            <Sidebar />



            {/* Content Area */}

            <div className="
                flex-1
                flex
                flex-col
                min-w-0
            ">


                <Topbar />


                <main
                    className="
                        flex-1
                        overflow-y-auto
                        p-6
                    "
                >

                    {children}

                </main>


            </div>


        </div>

    );

}