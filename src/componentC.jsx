
import { useState } from 'react';
import Instagram from './Instagram';
import YouTubeShorts from './YouTubeShorts';

function ComponentC() {
    const [name, setName] = useState(true);

    const change1 = () => {
        setName(!name);
    };

    return (
        <div style={{
            textAlign: "center",
            padding: "40px",
            minHeight: "300px",
            background: "linear-gradient(135deg, #fce7f3, #ede9fe)",
            borderRadius: "15px",
            fontFamily: "Arial"
        }}>

            <h1 style={{
                color: "#581c87",
                marginBottom: "30px"
            }}>
                Conditional Rendering
            </h1>

            <div style={{
                background: "white",
                padding: "30px",
                margin: "20px auto",
                maxWidth: "500px",
                borderRadius: "15px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.12)"
            }}>

                {name ? <Instagram /> : <YouTubeShorts />}

                <button
                    onClick={change1}
                    style={{
                        background: "linear-gradient(90deg, #7c3aed, #db2777)",
                        color: "white",
                        padding: "13px 35px",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        marginTop: "20px"
                    }}
                >
                    Change
                </button>

            </div>
        </div>
    );
}

export default ComponentC;
