import React from "react";
// src/components/MetricCard.jsx
export default function MetricCard({ title, value, trend, isPositive }) {
    return (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.04)', flex: 1, minWidth: '200px' }}>
            <div style={{ color: '#6c757d', fontSize: '14px', marginBottom: '10px' }}>{title}</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '5px' }}>{value}</div>
            <div style={{ color: isPositive ? '#2ed8b6' : '#ff5370', fontSize: '13px' }}>{trend}</div>
        </div>
    );
}
