import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>📚 Study Buddy</span>
      <div style={styles.links}>
        {user ? (
          <>
            <Link to="/notes" style={styles.link}>Notes</Link>
            <Link to="/ai" style={styles.link}>AI Tools</Link>
            <Link to="/support" style={styles.link}>Support</Link>
            <span style={styles.username}>👤 {user.username}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px", background: "#1e293b", color: "#fff" },
  brand: { fontWeight: "bold", fontSize: "1.2rem" },
  links: { display: "flex", gap: "16px", alignItems: "center" },
  link: { color: "#94a3b8", textDecoration: "none" },
  username: { color: "#e2e8f0" },
  btn: { background: "#ef4444", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "6px", cursor: "pointer" },
};
