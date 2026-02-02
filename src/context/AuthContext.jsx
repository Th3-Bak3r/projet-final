import React, { createContext, useContext, useState, useEffect } from 'react';
import { persistence } from '../utils/persistence';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('thumblify_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsLoggedIn(true);
        }
    }, []);

    const login = async (email, password) => {
        try {
            const users = await persistence.get('/api/users', 'thumblify_all_users');
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('thumblify_user', JSON.stringify(user));
                setUser(user);
                setIsLoggedIn(true);
                return { success: true };
            }
            return { success: false, message: 'Invalid credentials' };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'An error occurred during login' };
        }
    };

    const register = async (name, email, password) => {
        try {
            const users = await persistence.get('/api/users', 'thumblify_all_users');
            
            if (users.find(u => u.email === email)) {
                return { success: false, message: 'User already exists' };
            }
            
            const newUser = { name, email, password, createdAt: new Date().toISOString() };
            
            await persistence.save('/api/users', 'thumblify_all_users', newUser);
            
            return { success: true };
        } catch (error) {
             console.error('Register error:', error);
             return { success: false, message: 'An error occurred during registration' };
        }
    };

    const logout = () => {
        localStorage.removeItem('thumblify_user');
        setUser(null);
        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ user, isLoggedIn, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
