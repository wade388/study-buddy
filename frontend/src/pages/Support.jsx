import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Support() {
  const [form, setForm] = useState({
    title: "", description: "", steps: "",
    expected: "", actual: "", browser: "", priority: "medium"
  });
  const [msg, setMsg] = useState("");

  const submit = async () => {
    if (!form.title || !form.description) return setMsg("Title and description are required");
    try {
      await api.post("/api/bug-reports/", form);
      setMsg("✅ Bug report submitted successfully!");
      setForm({ title: "", description: "", steps: "", expected: "", actual: "", browser: "", priority: "medium" });
    } catch {
      setMsg("❌ Error submitting report");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={styles.page}>
        <h2 style={styles.heading}>🐛 Bug Report</h2>
        <p style={{ color: "#64748b" }}>Found an issue? Let us know — no login required.</p>

        {msg && <p style={styles.msg}>{msg}</p>}

        <div style={styles.grid}>
          <div style={styles.field}>
            <label style={styles.label}>Title *</label>
            <input style={styles.input} placeholder="Short description of the bug"
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Priority</label>
            <select style={styles.input} value={form.priority}
              onChange={e => setForm({ ...form, priority: e.target.value })}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Description *</label>
          <textarea style={styles.textarea} rows={3} placeholder="Detailed description"
            value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Steps to Reproduce</label>
          <textarea style={styles.textarea} rows={3} placeholder="1. Go to...\n2. Click...\n3. See error"
            value={form.steps} onChange={e => setForm({ ...form, steps: e.target.value })} />
        </div>

        <div style={styles.grid}>
          <div style={styles.field}>
            <label style={styles.label}>Expected Behavior</label>
            <textarea style={styles.textarea} rows={2} placeholder="What should happen"
              value={form.expected} onChange={e => setForm({ ...form, expected: e.target.value })} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Actual Behavior</label>
            <textarea style={styles.textarea} rows={2} placeholder="What actually happens"
              value={form.actual} onChange={e => setForm({ ...form, actual: e.target.value })} />
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Browser / Device</label>
          <input style={styles.input} placeholder="e.g. Chrome 120, Windows 11"
            value={form.browser} onChange={e => setForm({ ...form, browser: e.target.value })} />
        </div>

        <button style={styles.btn} onClick={submit}>📤 Submit Report</button>
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: "700px", margin: "0 auto", padding: "24px" },
  heading: { color: "#1e293b" },
  msg: { padding: "12px", borderRadius: "8px", background: "#f0fdf4", color: "#16a34a", border: "1px solid #bbf7d0" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  field: { display: "flex", flexDirection: "column", gap: "4px", marginBottom: "16px" },
  label: { fontWeight: "600", color: "#374151", fontSize: "14px" },
  input: { padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" },
  textarea: { padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", resize: "vertical" },
  btn: { padding: "12px 28px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "15px" },
};
