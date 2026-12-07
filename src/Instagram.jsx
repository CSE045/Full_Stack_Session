
function Instagram() {
    return (
        <div style={{
            width: "300px",
            padding: "25px",
            margin: "20px",
            textAlign: "center",
            background: "linear-gradient(135deg, #feda75, #fa7e1e, #d62976, #962fbf)",
            borderRadius: "15px",
            color: "white"
        }}>
            <h2>Instagram</h2>
            <p>Welcome to Instagram!</p>

            <button style={{
                padding: "10px 20px",
                margin: "8px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "white",
                color: "#d62976",
                cursor: "pointer"
            }}>
                Like
            </button>

            <button style={{
                padding: "10px 20px",
                margin: "8px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "white",
                color: "#d62976",
                cursor: "pointer"
            }}>
                Follow
            </button>
        </div>
    );
}

export default Instagram;
