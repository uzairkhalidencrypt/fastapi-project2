import React from "react";

export function Card({ title, children, footer }) {
    return (
        <div style={{ border: "1px solid #ccc" }}>
            <h3>{title}</h3>
            <div>{children}</div>
            <div style={{ marginTop: 12, borderTop: "1px solid #eee", paddingTop: 8 }}>{footer}</div>
        </div>
    );
}