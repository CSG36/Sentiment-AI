<h1>TEST WORKING</h1>
import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const analyzeSentiment = async () => {
    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Sentiment Analyzer 🚀</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text"
      />

      <button onClick={analyzeSentiment}>Analyze</button>

      {result && (
        <div>
          <p>{result.label}</p>
          <p>{result.score}</p>
        </div>
      )}
    </div>
  );
}

export default App;