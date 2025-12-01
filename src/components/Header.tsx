'use client';

import { useAuth } from '@/context/AuthContext';
import { LogOut, Menu } from 'lucide-react';

/**
 * Props for the Header component.
 */
interface HeaderProps {
    /** Callback function to handle the menu button click (typically for mobile sidebar toggle). */
    onMenuClick: () => void;
}

/**
 * Header component for the application.
 *
 * @remarks
 * Displays the current user's name, a logout button, and a menu toggle button for mobile views.
 * It uses the `useAuth` hook to access user information and the logout function.
 *
 * @param props - The component props.
 * @param props.onMenuClick - Function to call when the menu icon is clicked.
 * @returns The rendered Header component.
 */
const Header = ({ onMenuClick }: HeaderProps) => {
    const { user, logout } = useAuth();

    return (
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10">
            <button
                onClick={onMenuClick}
                className="text-gray-500 focus:outline-none lg:hidden mr-4"
            >
                <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center justify-between w-full">
                <div className="text-gray-500">
                    Welcome back, <span className="font-semibold text-gray-800">{user?.name}</span>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center text-gray-600 hover:text-red-600 transition-colors"
                >
                    <LogOut className="w-5 h-5 mr-2" />
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Header;
