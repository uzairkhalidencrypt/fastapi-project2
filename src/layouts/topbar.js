// src/layouts/Topbar.jsx
import React from "react";

export default function Topbar() {
    return (
        <header style={{ height: '70px', backgroundColor: '#fff', borderBottom: '1px solid #e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px' }}>
            <input type="text" placeholder="Search... (Ctrl + K)" style={{ padding: '8px 15px', borderRadius: '6px', border: '1px solid #ced4da', width: '250px' }} />
            <div>Jonh Smith (Admin)</div>
        </header>
    );
}
