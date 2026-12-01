import React, { useState, useMemo, useCallback } from 'react';

export default function PerformanceDemo() {
    const [count, setCount] = useState(0);
    const [items] = useState([...Array(1000).keys()]);

    // ==========================================
    // APPROACH 1: WITHOUT useMemo
    // This filter runs on EVERY SINGLE RENDER (e.g., every time you click "Increment Count")
    // ==========================================
    // console.time('WITHOUT useMemo Filter Time');
    // const evenNumbersWithoutMemo = items.filter(n => n % 2 === 0);
    // console.timeEnd('WITHOUT useMemo Filter Time');


    // ==========================================
    // APPROACH 2: WITH useMemo
    // This filter runs ONLY ONCE when the component mounts. 
    // Clicking "Increment Count" skips this calculation entirely!
    // ==========================================
    const evenNumbersWithMemo = useCallback(() => {
        console.time('WITH useMemo Filter Time');
        const result = items.filter(n => n % 2 === 0);
        console.timeEnd('WITH useMemo Filter Time');
        return result;
    }, [items]); // Only re-runs if the 'items' array itself changes


    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h2>Open your Browser Console to see the timing logs!</h2>

            <button
                onClick={() => setCount(count + 1)}
                style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
            >
                Increment Count: {count}
            </button>

            <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
                {/* <div>
                    <h3>Without Memo (Length: {evenNumbersWithoutMemo.length})</h3>
                    <p>This recalculates every single time you click the button above.</p>
                </div> */}

                <div>
                    <h3>With Memo (Length: {evenNumbersWithMemo().length}, {typeof evenNumbersWithMemo})</h3>
                    <p>This is cached. Clicking the button skips the loop entirely.</p>
                </div>
            </div>
        </div>
    );
}
