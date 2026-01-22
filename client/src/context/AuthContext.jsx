import React, { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Check if user is logged in and fetch fresh data
    useEffect(() => {
        const loadUser = async () => {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            if (userInfo && userInfo.token) {
                try {
                    // Fetch fresh user data from backend
                    const response = await fetch('http://localhost:5000/api/auth/profile', {
                        headers: {
                            'Authorization': `Bearer ${userInfo.token}`
                        }
                    });

                    if (response.ok) {
                        const freshData = await response.json();
                        // Merge fresh data with token
                        const updatedUser = { ...freshData, token: userInfo.token };
                        localStorage.setItem('userInfo', JSON.stringify(updatedUser));
                        setUser(updatedUser);
                    } else {
                        // Token invalid or expired, logout
                        localStorage.removeItem('userInfo');
                        setUser(null);
                    }
                } catch (error) {
                    console.error('Error loading user:', error);
                    // Keep the cached user data if fetch fails
                    setUser(userInfo);
                }
            }
            setLoading(false);
        };

        loadUser();
    }, []);

    // Login Function
    const login = async (email, password) => {
        try {
            setError(null);
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Register Function
    const register = async (name, email, password, nativeLanguage) => {
        try {
            setError(null);
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password, nativeLanguage }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Logout Function
    const logout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, error }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
