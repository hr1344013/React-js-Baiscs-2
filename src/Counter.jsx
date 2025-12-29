// In this we are seeing the use of the updter function in the react js .
//Takes the pending state to calculate the next state.
//Reacts puts your updater function in a queue (waiting in line).
//During the next render, it will call them in the same order.
import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(prev => prev + 1);
        setCount(prev => prev + 1);
        setCount(prev => prev + 1);
    };

    const decrement = () => {
        setCount(prev => prev - 1);
    };

    const reset = () => {
        setCount(prev => prev = 0);
    };

    return (
        <div className="counter-container">
            <p className="count-display">{count}</p>
            <button onClick={decrement}>Decrement</button>
            <button onClick={increment}>Increment</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Counter;
