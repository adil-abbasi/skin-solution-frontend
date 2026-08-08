import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import authService from "../services/authService";

export default function AuthProvider({ children }) {

    const [token, setToken] = useState(localStorage.getItem("token"));

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const initializeAuth = async () => {

            if (!token) {

                setLoading(false);

                return;

            }

            try {

                const currentUser = await authService.getCurrentUser();

                setUser(currentUser);

            }

            catch {

                localStorage.removeItem("token");

                setToken(null);

                setUser(null);

            }

            finally {

                setLoading(false);

            }

        };

        initializeAuth();

    }, [token]);

    const login = (jwt, userData = null) => {

        localStorage.setItem("token", jwt);

        setToken(jwt);

        if (userData) {

            setUser(userData);

        }

    };

    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);

        setUser(null);

    };

    return (

        <AuthContext.Provider

            value={{

                token,

                user,

                loading,

                login,

                logout,

                setUser,

                isAuthenticated: !!token,

            }}

        >

            {children}

        </AuthContext.Provider>

    );

}