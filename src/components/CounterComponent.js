import React, { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CounterComponent = ({ countTo }) => {
    const [count, setCount] = useState(() => (prefersReducedMotion() ? countTo : 0));

    useEffect(() => {
        if (prefersReducedMotion()) {
            setCount(countTo);
            return undefined;
        }
        const id = setInterval(() => setCount((oldCount) => oldCount + 1), (500 - countTo) / 2);

        return () => {
            clearInterval(id);
        };
    }, [countTo]);

    return (
        <span className="number">{(count <= countTo) ? count : countTo}</span>
    )
}

export default CounterComponent;
