import React from "react";
// src/layouts/DashboardLayout.jsx
import Sidebar from './sidebar';
import Topbar from './topbar';

export default function DashboardLayout({ children }) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa', fontFamily: 'sans-serif' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Topbar />
                <main style={{ padding: '30px', flex: 1 }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
