'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * A wrapper component that protects routes requiring authentication.
 *
 * @remarks
 * This component checks if the user is authenticated. If not, it redirects them to the login page.
 * While the authentication status is loading, it displays a loading indicator.
 *
 * @param props - The component props.
 * @param props.children - The child components to render if the user is authenticated.
 * @returns The children if authenticated, or a loading/null state during checks/redirects.
 */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!user) {
        return null;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
