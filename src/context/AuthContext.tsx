'use client';

import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import Cookies from 'js-cookie';
import api from '@/services/api';
import { useRouter } from 'next/navigation';

/**
 * Represents a user in the system.
 */
interface User {
    /** The unique identifier of the user. */
    _id: string;
    /** The name of the user. */
    name: string;
    /** The email address of the user. */
    email: string;
    /** The role of the user (e.g., 'admin', 'editor'). */
    role: string;
}

/**
 * Defines the shape of the authentication context.
 */
interface AuthContextType {
    /** The current authenticated user, or null if not authenticated. */
    user: User | null;
    /**
     * Authenticates a user with email and password.
     *
     * @param email - The user's email address.
     * @param password - The user's password.
     * @returns A promise that resolves when login is successful.
     */
    login: (email: string, password: string) => Promise<void>;
    /**
     * Logs out the current user and clears the authentication token.
     */
    logout: () => void;
    /** Indicates whether the authentication status is currently being checked. */
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Provides authentication context to its children.
 *
 * @remarks
 * This component manages the user's authentication state, including checking for an existing session
 * on mount, logging in, and logging out. It restricts access to users with 'admin' or 'editor' roles.
 *
 * @param props - The component props.
 * @param props.children - The child components that will have access to the auth context.
 * @returns The AuthContext Provider wrapping the children.
 */
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const logout = useCallback(() => {
        Cookies.remove('admin_token');
        setUser(null);
        router.push('/login');
    }, [router]);

    useEffect(() => {
        /**
         * Checks for an existing authentication token and verifies the user.
         */
        const checkUser = async () => {
            const token = Cookies.get('admin_token');
            if (token) {
                try {
                    const { data } = await api.get('/auth/me');
                    // Check if user is admin or editor
                    if (data.role !== 'admin' && data.role !== 'editor') {
                        logout();
                    } else {
                        setUser(data);
                    }
                } catch (error) {
                    console.error('Auth check failed', error);
                    logout();
                }
            }
            setLoading(false);
        };
        checkUser();
    }, [logout]);

    const login = async (email: string, password: string) => {
        try {
            const { data } = await api.post('/auth/login', { email, password });
            if (data.role !== 'admin' && data.role !== 'editor') {
                throw new Error('Not authorized as admin');
            }
            Cookies.set('admin_token', data.token, { expires: 30 });
            setUser(data);
            router.push('/dashboard');
        } catch (error) {
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * Custom hook to access the authentication context.
 *
 * @returns The authentication context value.
 * @throws Will throw an error if used outside of an AuthProvider.
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
