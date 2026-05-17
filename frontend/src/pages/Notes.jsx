import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await api.get("/api/notes/");
    setNotes(data);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!form.title || !form.content) return setMsg("Title and content required");
    try {
      if (editId) {
        await api.patch(`/api/notes/${editId}/`, form);
      } else {
        await api.post("/api/notes/", form);
      }
      setForm({ title: "", content: "" });
      setEditId(null);
      setMsg("Saved!");
      load();
    } catch {
      setMsg("Error saving note");
    }
  };

  const del = async (id) => {
    await api.delete(`/api/notes/${id}/`);
    load();
  };

  const edit = (note) => {
    setForm({ title: note.title, content: note.content });
    setEditId(note.id);
  };

  return (
    <div>
      <Navbar />
      <div style={styles.page}>
        <div style={styles.form}>
          <h3>{editId ? "✏️ Edit Note" : "➕ New Note"}</h3>
          <input style={styles.input} placeholder="Title" value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })} />
          <textarea style={styles.textarea} placeholder="Content..." value={form.content}
            onChange={e => setForm({ ...form, content: e.target.value })} rows={5} />
          <button style={styles.btn} onClick={save}>{editId ? "Update" : "Save"}</button>
          {editId && <button style={styles.cancel} onClick={() => { setEditId(null); setForm({ title: "", content: "" }); }}>Cancel</button>}
          {msg && <p style={{ color: "#3b82f6" }}>{msg}</p>}
        </div>

        <div style={styles.list}>
          <h3>📋 My Notes ({notes.length})</h3>
          {notes.length === 0 && <p style={{ color: "#94a3b8" }}>No notes yet. Create your first one!</p>}
          {notes.map(n => (
            <div key={n.id} style={styles.card}>
              <h4 style={styles.cardTitle}>{n.title}</h4>
              <p style={styles.cardContent}>{n.content}</p>
              <div style={styles.actions}>
                <button style={styles.editBtn} onClick={() => edit(n)}>✏️ Edit</button>
                <button style={styles.delBtn} onClick={() => del(n.id)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: "900px", margin: "0 auto", padding: "24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" },
  textarea: { padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", resize: "vertical" },
  btn: { padding: "10px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  cancel: { padding: "10px", background: "#94a3b8", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" },
  list: {},
  card: { background: "#fff", borderRadius: "10px", padding: "16px", marginBottom: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" },
  cardTitle: { margin: "0 0 8px", color: "#1e293b" },
  cardContent: { margin: "0 0 12px", color: "#475569", fontSize: "14px" },
  actions: { display: "flex", gap: "8px" },
  editBtn: { padding: "6px 12px", background: "#f59e0b", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" },
  delBtn: { padding: "6px 12px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" },
};
