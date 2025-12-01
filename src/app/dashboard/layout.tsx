'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

/**
 * Layout component for the dashboard area.
 *
 * @remarks
 * Defines the common structure for all dashboard pages, including a sidebar, a header,
 * and the main content area. It manages the state of the sidebar (open/closed) and
 * ensures that all dashboard routes are protected via `ProtectedRoute`.
 *
 * @param props - The component props.
 * @param props.children - The child components (dashboard pages) to render.
 * @returns The dashboard layout structure.
 */
export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <ProtectedRoute>
                        {children}
                    </ProtectedRoute>
                </main>
            </div>
        </div>
    );
}
