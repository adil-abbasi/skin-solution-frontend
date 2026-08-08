import {
    Routes,
    Route
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import OPD from "./pages/OPD";
import OPDHistory from "./pages/OPDHistory";
import Settings from "./pages/Settings";

import Patients from "./pages/patients/Patients";
import Doctors from "./pages/doctors/Doctors";

import Layout from "./components/layout/MainLayout";

import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {

    return (

        <Routes>

            {/* Public Route */}

            <Route

                path="/"

                element={<Login />}

            />



            {/* Dashboard */}

            <Route

                path="/dashboard"

                element={

                    <ProtectedRoute>

                        <Layout>

                            <Dashboard />

                        </Layout>

                    </ProtectedRoute>

                }

            />



            {/* Patients */}

            <Route

                path="/patients"

                element={

                    <ProtectedRoute>

                        <Layout>

                            <Patients />

                        </Layout>

                    </ProtectedRoute>

                }

            />



            {/* Doctors */}

            <Route

                path="/doctors"

                element={

                    <ProtectedRoute>

                        <Layout>

                            <Doctors />

                        </Layout>

                    </ProtectedRoute>

                }

            />



            {/* OPD */}

            <Route

                path="/opd"

                element={

                    <ProtectedRoute>

                        <Layout>

                            <OPD />

                        </Layout>

                    </ProtectedRoute>

                }

            />



            {/* OPD History */}

            <Route

                path="/opd-history"

                element={

                    <ProtectedRoute>

                        <Layout>

                            <OPDHistory />

                        </Layout>

                    </ProtectedRoute>

                }

            />



            {/* Settings */}

            <Route

                path="/settings"

                element={

                    <ProtectedRoute>

                        <Layout>

                            <Settings />

                        </Layout>

                    </ProtectedRoute>

                }

            />



        </Routes>

    );

}