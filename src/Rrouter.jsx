
import Table1 from "./Table1";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import ComponentC from "./componentC";
import Home from "./Home";

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav style={{
            background: "linear-gradient(90deg, #141E46, #304C89)",
            padding: "18px 30px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
        }}>
            <ul style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "25px",
                listStyle: "none",
                margin: 0,
                padding: 0,
                flexWrap: "wrap"
            }}>
                <li>
                    <button
                        onClick={() => navigate("/")}
                        style={buttonStyle}
                    >
                        CRUD OPERATIONS
                    </button>
                </li>

                <li>
                    <button
                        onClick={() => navigate("/Home")}
                        style={buttonStyle}
                    >
                        INCREMENT AND DECREMENT
                    </button>
                </li>

                <li>
                    <button
                        onClick={() => navigate("/componentC")}
                        style={buttonStyle}
                    >
                        CONDITIONAL RENDERING
                    </button>
                </li>
            </ul>
        </nav>
    );
}

const buttonStyle = {
    background: "#ffffff",
    color: "#172554",
    padding: "12px 22px",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 3px 8px rgba(0,0,0,0.15)"
};

function Rrouter() {
    return (
        <Router>
            <div style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #e0e7ff, #f8fafc)",
                fontFamily: "Arial, sans-serif"
            }}>

                <Navbar />

                <div style={{
                    maxWidth: "1100px",
                    margin: "40px auto",
                    padding: "30px",
                    background: "white",
                    borderRadius: "15px",
                    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
                    minHeight: "400px"
                }}>

                    <Routes>
                        <Route path="/" element={<Table1 />} />
                        <Route path="/Home" element={<Home />} />
                        <Route path="/componentC" element={<ComponentC />} />
                    </Routes>

                </div>
            </div>
        </Router>
    );
}

export default Rrouter;
