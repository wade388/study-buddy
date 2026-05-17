import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function AITools() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("summarize");

  const summarize = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post("/api/ai/summarize/", { text });
      setSummary(data.summary);
    } catch (e) {
      setSummary("Error: " + (e.response?.data?.error || "something went wrong"));
    }
    setLoading(false);
  };

  const generateQuiz = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post("/api/ai/quiz/", { text, count });
      setQuiz(data.questions);
    } catch (e) {
      setQuiz([]);
      alert("Error: " + (e.response?.data?.error || "something went wrong"));
    }
    setLoading(false);
  };

  return (
    <div>
      <Navbar />
      <div style={styles.page}>
        <h2 style={styles.heading}>🤖 AI Study Tools</h2>

        <div style={styles.tabs}>
          <button style={tab === "summarize" ? styles.activeTab : styles.tab} onClick={() => setTab("summarize")}>📝 Summarize</button>
          <button style={tab === "quiz" ? styles.activeTab : styles.tab} onClick={() => setTab("quiz")}>🧠 Quiz Generator</button>
        </div>

        <textarea style={styles.textarea} placeholder="Paste your study notes here... (max 5000 chars)"
          value={text} onChange={e => setText(e.target.value)} rows={8} />
        <p style={{ color: "#94a3b8", fontSize: "13px" }}>{text.length}/5000 characters</p>

        {tab === "summarize" && (
          <div>
            <button style={styles.btn} onClick={summarize} disabled={loading}>
              {loading ? "Summarizing..." : "✨ Summarize Text"}
            </button>
            {summary && (
              <div style={styles.result}>
                <h4>📋 Summary:</h4>
                <pre style={styles.pre}>{summary}</pre>
              </div>
            )}
          </div>
        )}

        {tab === "quiz" && (
          <div>
            <div style={styles.row}>
              <label>Number of questions:</label>
              <input type="number" min={1} max={10} value={count}
                onChange={e => setCount(Number(e.target.value))}
                style={styles.numInput} />
            </div>
            <button style={styles.btn} onClick={generateQuiz} disabled={loading}>
              {loading ? "Generating..." : "🎯 Generate Quiz"}
            </button>
            {quiz.length > 0 && (
              <div style={styles.result}>
                <h4>🧠 Quiz Questions:</h4>
                {quiz.map((q, i) => (
                  <div key={i} style={styles.qCard}>
                    <p style={styles.qText}><strong>Q{i + 1}:</strong> {q.question}</p>
                    <ul style={styles.options}>
                      {q.options.map((opt, j) => (
                        <li key={j} style={opt.startsWith(q.answer) ? styles.correct : styles.option}>{opt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: "800px", margin: "0 auto", padding: "24px" },
  heading: { color: "#1e293b" },
  tabs: { display: "flex", gap: "8px", marginBottom: "16px" },
  tab: { padding: "10px 20px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" },
  activeTab: { padding: "10px 20px", borderRadius: "8px", border: "none", background: "#3b82f6", color: "#fff", cursor: "pointer", fontWeight: "bold" },
  textarea: { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", resize: "vertical", boxSizing: "border-box" },
  btn: { padding: "12px 24px", background: "#8b5cf6", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "15px" },
  result: { marginTop: "20px", background: "#f8fafc", borderRadius: "10px", padding: "20px", border: "1px solid #e2e8f0" },
  pre: { whiteSpace: "pre-wrap", fontFamily: "inherit", lineHeight: "1.6" },
  row: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  numInput: { width: "70px", padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1" },
  qCard: { background: "#fff", borderRadius: "8px", padding: "16px", marginBottom: "12px", border: "1px solid #e2e8f0" },
  qText: { margin: "0 0 10px", color: "#1e293b" },
  options: { margin: 0, paddingLeft: "20px" },
  option: { color: "#475569", marginBottom: "4px" },
  correct: { color: "#16a34a", fontWeight: "bold", marginBottom: "4px" },
};
