import { useState } from 'react';

export default function App() {
    const [count, setCount] = useState(0);

    return (
        <>
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Bun + React SSR & Client</title>
                <script src='/client.tsx'/>
            </head>
            <body>
                <h1>Counter: {count}</h1>
                <button onClick={() => setCount(count + 1)}>
                    Increment
                </button>
                <button onClick={() => setCount(count - 1)}>
                    Decrement
                </button>
            </body>
        </html>
        </>
    );
}