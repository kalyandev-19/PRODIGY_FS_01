import { useState, createContext, useContext, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for token and user info on mount
        const token = localStorage.getItem('token');
        const userInfo = localStorage.getItem('user');

        if (token && userInfo) {
            setUser(JSON.parse(userInfo));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const data = response.data;

        localStorage.setItem('token', data.token);

        const userInfo = { id: data._id, name: data.name, email: data.email, role: data.role };
        localStorage.setItem('user', JSON.stringify(userInfo));

        setUser(userInfo);
    };

    const register = async (name, email, password) => {
        const response = await api.post('/auth/register', { name, email, password });
        const data = response.data;

        localStorage.setItem('token', data.token);

        const userInfo = { id: data._id, name: data.name, email: data.email, role: data.role };
        localStorage.setItem('user', JSON.stringify(userInfo));

        setUser(userInfo);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
