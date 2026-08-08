import { Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function ProtectedRoute({ children }) {

    const {
        token,
        loading,
    } = useContext(AuthContext);

    // Wait until authentication check finishes
    if (loading) {

        return (

            <div className="flex items-center justify-center min-h-screen bg-slate-100">

                <div className="bg-white rounded-2xl shadow-lg px-10 py-8">

                    <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

                    <p className="mt-5 text-slate-600 font-medium text-center">

                        Verifying session...

                    </p>

                </div>

            </div>

        );

    }

    // Not logged in
    if (!token) {

        return <Navigate to="/" replace />;

    }

    // Logged in
    return children;

}