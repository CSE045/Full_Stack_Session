
function YouTubeShorts() {
    return (
        <div style={{
            width: "300px",
            padding: "25px",
            margin: "20px",
            textAlign: "center",
            backgroundColor: "#222",
            borderRadius: "15px",
            color: "white",
            border: "2px solid red"
        }}>
            <h2>YouTube Shorts</h2>
            <p>Welcome to YouTube Shorts!</p>

            <button style={{
                padding: "10px 20px",
                margin: "8px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "red",
                color: "white",
                cursor: "pointer"
            }}>
                Like
            </button>

            <button style={{
                padding: "10px 20px",
                margin: "8px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "red",
                color: "white",
                cursor: "pointer"
            }}>
                Subscribe
            </button>
        </div>
    );
}

export default YouTubeShorts;
