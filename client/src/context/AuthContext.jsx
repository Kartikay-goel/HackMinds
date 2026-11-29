import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

axios.defaults.withCredentials = true;

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get(`${API_BASE_URL}/api/auth/me`);
                setUser(res.data);
            } catch (error) {
                setUser(null);
            } finally {
                setAuthLoading(false);
            }
        };
        checkAuth();
    }, []);

    const signup = async (name, email, password) => {
        const res = await axios.post(`${API_BASE_URL}/api/auth/signup`, {
            name,
            email,
            password,
        });
        setUser(res.data);
        return res.data;
    };

    const login = async (email, password) => {
        const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
            email,
            password,
        });
        setUser(res.data);
        return res.data;
    };

    const logout = async () => {
    await axios.post(`${API_BASE_URL}/api/auth/logout`);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, authLoading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);