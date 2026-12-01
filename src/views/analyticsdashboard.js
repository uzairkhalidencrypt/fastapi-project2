import React from "react";
// src/views/AnalyticsDashboard.jsx
import WelcomeBanner from '../components/welcomeBanner';
import MetricCard from "../components/metricCard";
import Sidebar from "../layouts/sidebar";
import Topbar from "../layouts/topbar";


export default function AnalyticsDashboard() {
    const dashboardMetrics = [
        { id: 1, title: 'All Earnings', value: '$3,020', trend: '+30.6%', isPositive: true },
        { id: 2, title: 'Page Views', value: '290K+', trend: '+30.6%', isPositive: true },
        { id: 3, title: 'Total Task', value: '839', trend: 'New Tasks', isPositive: true },
        { id: 4, title: 'Download', value: '2,067', trend: '-10.2%', isPositive: false }
    ];

    return (
        <>
            <Sidebar />
            <Topbar />
            <WelcomeBanner />
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {dashboardMetrics.map((metric) => (
                    <MetricCard
                        key={metric.id}
                        title={metric.title}
                        value={metric.value}
                        trend={metric.trend}
                        isPositive={metric.isPositive}
                    />
                ))}
            </div>
        </>
    );
}
