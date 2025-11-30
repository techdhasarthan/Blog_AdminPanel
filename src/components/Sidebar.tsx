'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Folder, Tag, MessageSquare, Users, Settings, X } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    const pathname = usePathname();

    const links = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/posts', label: 'Posts', icon: FileText },
        { href: '/dashboard/categories', label: 'Categories', icon: Folder },
        { href: '/dashboard/tags', label: 'Tags', icon: Tag },
        { href: '/dashboard/comments', label: 'Comments', icon: MessageSquare },
        { href: '/dashboard/users', label: 'Users', icon: Users },
        { href: '/dashboard/settings', label: 'Settings', icon: Settings },
    ];

    return (
        <>
            {/* Mobile Backdrop */}
            <div
                className={`fixed inset-0 z-20 transition-opacity bg-black opacity-50 lg:hidden ${
                    isOpen ? 'block' : 'hidden'
                }`}
                onClick={onClose}
            ></div>

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-30 w-64 overflow-y-auto transition duration-300 transform bg-gray-900 text-white lg:translate-x-0 lg:static lg:inset-0 ${
                    isOpen ? 'translate-x-0 ease-out' : '-translate-x-full ease-in'
                }`}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-800">
                    <span className="text-2xl font-bold">Admin Panel</span>
                    {/* Close button for mobile */}
                    <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <nav className="mt-4">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => onClose()} // Close sidebar on link click (mobile)
                                className={`flex items-center px-6 py-3 hover:bg-gray-800 transition-colors ${
                                    isActive ? 'bg-gray-800 border-r-4 border-blue-500' : ''
                                }`}
                            >
                                <Icon className="w-5 h-5 mr-3" />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </>
    );
};

export default Sidebar;
