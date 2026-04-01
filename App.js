import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Backend not working ❌");
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      
      {/* 🌈 NAVBAR */}
      <div style={styles.navbar}>
        <h2>🤖 Sentiment AI</h2>
      </div>

      {/* 🚀 HERO */}
      <div style={styles.container}>
        <h1 style={styles.title}>Analyze Emotions Instantly</h1>
        <p style={styles.subtitle}>
          Enter any text and get real-time AI sentiment analysis
        </p>

        {/* ✏️ INPUT */}
        <div style={styles.inputBox}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
            style={styles.input}
          />
          <button onClick={analyze} style={styles.button}>
            Analyze
          </button>
        </div>

        {/* ⏳ LOADING */}
        {loading && <p style={styles.loading}>Analyzing...</p>}

        {/* 📊 RESULT */}
        {result && (
          <div style={styles.result}>
            <h3>Result</h3>
            <p>
              <b>Label:</b>{" "}
              <span
                style={{
                  color:
                    result.label === "POSITIVE"
                      ? "green"
                      : result.label === "NEGATIVE"
                      ? "red"
                      : "orange",
                }}
              >
                {result.label}
              </span>
            </p>

            <p>
              <b>Confidence:</b> {result.score.toFixed(3)}
            </p>

            {/* 📈 Progress bar */}
            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${result.score * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    margin: 0,
    fontFamily: "Segoe UI, sans-serif",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    height: "100vh",
    color: "white",
  },

  navbar: {
    padding: "15px 30px",
    background: "rgba(0,0,0,0.2)",
    backdropFilter: "blur(10px)",
  },

  container: {
    textAlign: "center",
    marginTop: "80px",
    padding: "20px",
  },

  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#e0e0e0",
    marginBottom: "30px",
  },

  inputBox: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },

  input: {
    width: "300px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "14px",
  },

  button: {
    padding: "12px 20px",
    background: "#ff7a18",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  loading: {
    marginTop: "15px",
    fontSize: "16px",
  },

  result: {
    marginTop: "30px",
    padding: "20px",
    background: "white",
    color: "#333",
    display: "inline-block",
    borderRadius: "12px",
    minWidth: "250px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },

  progressBar: {
    width: "100%",
    height: "10px",
    background: "#ddd",
    borderRadius: "5px",
    marginTop: "10px",
  },

  progressFill: {
    height: "100%",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    borderRadius: "5px",
  },
};

export default App;