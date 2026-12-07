
import { useState, useEffect } from 'react';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function Home() {

  const name = "Deepi";
  const [count, setCount] = useState(2);

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

  const reset = () => {
    setCount(0)
  }

  useEffect(() => {
    console.log("count has Changed", count);
  }, []);

  return (
    <div style={{
      textAlign: "center",
      padding: "40px",
      fontFamily: "Arial",
      background: "linear-gradient(135deg, #e0e7ff, #fce7f3)",
      borderRadius: "15px",
      minHeight: "300px"
    }}>

      <h1 style={{
        color: "#312e81",
        fontSize: "32px"
      }}>
        Hi, {name}! 👋
      </h1>

      <p style={{
        color: "#64748b",
        fontSize: "17px"
      }}>
        This is React Session
      </p>

      <div style={{
        background: "white",
        padding: "25px",
        margin: "25px auto",
        maxWidth: "350px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.12)"
      }}>

        <h2 style={{
          color: "#4338ca",
          fontSize: "28px"
        }}>
          Count: {count}
        </h2>

        <button onClick={increment} style={{
          background: "#16a34a",
          color: "white",
          padding: "12px 20px",
          border: "none",
          borderRadius: "8px",
          margin: "8px",
          cursor: "pointer"
        }}>
          Increment +
        </button>

        <button onClick={decrement} style={{
          background: "#dc2626",
          color: "white",
          padding: "12px 20px",
          border: "none",
          borderRadius: "8px",
          margin: "8px",
          cursor: "pointer"
        }}>
          Decrement -
        </button>

        <button onClick={reset} style={{
          background: "#2563eb",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "8px",
          margin: "8px",
          cursor: "pointer"
        }}>
          Reset ↻
        </button>

      </div>
    </div>
  );
}

export default Home;
