// src/layouts/Sidebar.jsx
import React from "react";

export default function Sidebar() {
    const menuItems = ['Dashboard', 'Analytics', 'Finance', 'Statistics', 'Membership'];
    return (
        <aside style={{ width: '240px', backgroundColor: '#fff', borderRight: '1px solid #e9ecef', padding: '20px' }}>
            <h2 style={{ color: '#4680ff', marginBottom: '30px' }}>Able Pro</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {menuItems.map((item) => (
                    <li key={item} style={{ padding: '12px 15px', borderRadius: '6px', cursor: 'pointer', marginBottom: '5px', backgroundColor: item === 'Dashboard' ? '#e8f0fe' : 'transparent', color: item === 'Dashboard' ? '#4680ff' : '#333' }}>
                        {item}
                    </li>
                ))}
            </ul>
        </aside>
    );
}
