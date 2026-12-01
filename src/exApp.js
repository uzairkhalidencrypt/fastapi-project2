import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Cal from './cal';
import Timer from './timer';
import Input from './input';
import ExInput from './exInput';
import NewInput from './newInput';
import Theme from './theme';
import Dom from './dom';
import UiDom, { Hello } from './card'
import AnalyticsDashboard from './views/analyticsdashboard';
import Todo from './todo';
let count = 0;
function App() {


    console.log(count)
    const [showNav, setShowNav] = useState(true)
    useEffect(() => {
        const interval = setInterval(() => { count += 1; }, 2000)
        return () => { clearInterval(interval) }
    }, [])
    return (
        // REMOVED: alignItems: 'center' and justifyContent: 'center' from here
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f8f9fa' }}>
            <h1 onClick={() => setShowNav(prev => !prev)}>{count}</h1>

            {showNav && (
                <nav style={{
                    width: '240px',
                    minWidth: '240px', // Prevents the sidebar from getting squeezed
                    backgroundColor: '#fff',
                    borderRight: '1px solid #e0e0e0',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#1677ff' }}>Navigation Panel</h3>
                    <Link to="/analyticsdashboard" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>AnalyticsDashboard</Link>
                    <Link to="/cal" style={{ textDecoration: 'none', color: '#666' }}>Cal</Link>
                    <Link to="/timer" style={{ textDecoration: 'none', color: '#666' }}>Timer</Link>
                    <Link to="/input" style={{ textDecoration: 'none', color: '#666' }}>Input</Link>
                    <Link to="/exInput" style={{ textDecoration: 'none', color: '#666' }}>ExInput</Link>
                    <Link to="/newInput" style={{ textDecoration: 'none', color: '#666' }}>NewInput</Link>
                    <Link to="/theme" style={{ textDecoration: 'none', color: '#666' }}>Theme</Link>
                    <Link to="/dom" style={{ textDecoration: 'none', color: '#666' }}>Dom</Link>
                    <Link to="/page" style={{ textDecoration: 'none', color: '#666' }}>Page</Link>
                    <Link to="/hello" style={{ textDecoration: 'none', color: '#666' }}>Hello</Link>
                    <Link to="/todo">Todo</Link>
                </nav>
            )}

            {/* 
              ADDED FLEX CONTAINER WRAPPER: 
              This forces the router views to occupy 100% of the remaining right side space!
            */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Routes>
                    <Route path="/cal" element={<Cal />} />
                    <Route path="/timer" element={<Timer setHideLayout={setShowNav} />} />
                    <Route path="/input" element={<Input />} />
                    <Route path="/exInput" element={<ExInput />} />
                    <Route path="/newInput" element={<NewInput />} />
                    <Route path="/theme" element={<Theme />} />
                    <Route path="/dom" element={<Dom />} />
                    <Route path="/page" element={<UiDom />} />
                    <Route path="/hello" element={<Hello />} />
                    <Route path="/analyticsdashboard" element={<AnalyticsDashboard />} />
                    <Route path="/" element={<AnalyticsDashboard />} />
                    <Route path="/todo" element={<Todo />} />
                </Routes>
            </div>

        </div>
    );
}

export default function AppContent() {
    return (
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
}
