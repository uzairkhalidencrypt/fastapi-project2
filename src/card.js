import React from "react";
import { Card } from './components/excard';
//card component
export function Hello() {
    return (
        <div style={{ border: "1px solid #fa3d3d", padding: 16, margin: "10px" }}>
            <h3>hello</h3>
        </div>
    );
}


//2. use card 3 times with different content
export default function Page() {
    return (
        <div style={{ maxWidth: 500, margin: "0 auto", fontFamily: "sans-serif" }}>
            <h2>My Dashboard</h2>
            {/* Card 1: Text content with text footer */}
            <Card title="Profile" footer="Status: Active">
                <p>Name: john</p>
                <p>Role: Admin</p>
            </Card>

            {/* Card 2: Form content with button footer */}
            <Card title="Settings" footer={<button>Save Settings</button>}>
                <label>
                    <input type="checkbox" defaultChecked />Enable Notifications
                </label>
            </Card>

            {/* Card 3: Numeric stat with link footer */}
            <Card title="Analytics" footer={<a href="#reports">View details</a>}>
                <h1 style={{ margin: 0, color: "blue" }}>$5000</h1>
                <p style={{ margin: 0, color: "#666" }}>Total revenue this week</p>
            </Card>
        </div>
    );

}