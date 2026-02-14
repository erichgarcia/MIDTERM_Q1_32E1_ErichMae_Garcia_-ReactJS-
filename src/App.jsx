import { useState } from "react";
import "./App.css";

export default function App() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    return (
        <div className="app-container">
            <h1>ReactJS Midterm Q1</h1>

            {/* Input example */}
            <div className="card">
                <h3>Enter your name</h3>
                <input
                    type="text"
                    placeholder="Type your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                {name && <p>Hello, {name} 👋</p>}
            </div>

            {/* Counter example */}
            <div className="card">
                <h3>Counter</h3>
                <p>Count: {count}</p>
                <button onClick={() => setCount(count + 1)}>Increase</button>
                <button onClick={() => setCount(count - 1)}>Decrease</button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>
        </div>
    );
}