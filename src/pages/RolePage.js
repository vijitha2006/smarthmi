import { useState } from "react";

export default function RolePage({ setRole }) {
  const [showLogin, setShowLogin] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Operator");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const credentials = {
    Operator: { username: "operator", password: "operator123" },
    Engineer: { username: "engineer", password: "engineer123" },
    Manager: { username: "manager", password: "manager123" }
  };

  function handleLogin() {
    const user = credentials[selectedRole];

    if (username === user.username && password === user.password) {
      setRole(selectedRole);
    } else {
      setError("Invalid username or password for selected role");
    }
  }

  return (
    <div style={pageStyle}>
      <nav style={navStyle}>
        <h2 style={logoStyle}>⚙️ Smart Pulse</h2>
        <button style={navBtn} onClick={() => setShowLogin(true)}>
          Sign in
        </button>
      </nav>

      <section style={heroStyle}>
        <div style={leftStyle}>
          <h1 style={welcomeStyle}>Welcome!</h1>
          <h2 style={titleStyle}>Next Gen Control System Interface</h2>

          <p style={subtitleStyle}>
            A secure role-based industrial monitoring platform with live sensor
            data, drag-and-drop personalization, and intelligent alert detection.
          </p>

          <button style={primaryBtn} onClick={() => setShowLogin(true)}>
            Get Started →
          </button>
        </div>

        <div style={rightStyle}>
          <div style={loginCard}>
            {!showLogin ? (
              <>
                <h2 style={{ marginTop: 0 }}>Select Role</h2>
                <p style={{ color: "#64748b" }}>
                  Choose your industrial access level to continue.
                </p>

                <div style={roleGrid}>
                  {["Operator", "Engineer", "Manager"].map((role) => (
                    <div
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      style={{
                        ...roleBox,
                        border:
                          selectedRole === role
                            ? "2px solid #2563eb"
                            : "2px solid #e2e8f0",
                        background:
                          selectedRole === role ? "#eff6ff" : "#f8fafc"
                      }}
                    >
                      <h3>
                        {role === "Operator"
                          ? "👷 Operator"
                          : role === "Engineer"
                          ? "🛠 Engineer"
                          : "📊 Manager"}
                      </h3>
                    </div>
                  ))}
                </div>

                <button style={loginBtn} onClick={() => setShowLogin(true)}>
                  Continue to Sign in
                </button>
              </>
            ) : (
              <>
                <h2 style={{ marginTop: 0 }}>Sign in</h2>
                <p style={{ color: "#64748b" }}>
                  Selected Role: <b>{selectedRole}</b>
                </p>

                <input
                  type="text"
                  placeholder={`Enter ${selectedRole} username`}
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  style={inputStyle}
                />

                <input
                  type="password"
                  placeholder={`Enter ${selectedRole} password`}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  style={inputStyle}
                />

                {error && <p style={{ color: "#dc2626" }}>{error}</p>}

                <button style={loginBtn} onClick={handleLogin}>
                  Login
                </button>

                <button
                  style={backBtn}
                  onClick={() => {
                    setShowLogin(false);
                    setUsername("");
                    setPassword("");
                    setError("");
                  }}
                >
                  ← Change Role
                </button>

                <div style={hintStyle}>
                  <b>Demo Login:</b>
                  <p>Username: {credentials[selectedRole].username}</p>
                  <p>Password: {credentials[selectedRole].password}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(120deg, #ffffff 0%, #eef4ff 45%, #dbeafe 100%)",
  fontFamily: "Arial, sans-serif",
  color: "#0f172a"
};

const navStyle = {
  height: "80px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 60px",
  background: "white",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
};

const logoStyle = {
  fontSize: "34px",
  margin: 0,
  fontWeight: "900"
};

const navBtn = {
  background: "#f97316",
  color: "white",
  border: "none",
  padding: "14px 28px",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px"
};

const heroStyle = {
  minHeight: "calc(100vh - 80px)",
  display: "grid",
  gridTemplateColumns: "1fr 430px",
  gap: "70px",
  alignItems: "center",
  padding: "50px 70px",
  boxSizing: "border-box"
};

const leftStyle = { maxWidth: "820px" };

const rightStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const welcomeStyle = {
  color: "#2563eb",
  fontSize: "40px",
  marginBottom: "12px"
};

const titleStyle = {
  fontSize: "70px",
  lineHeight: "1.05",
  margin: "0 0 25px 0",
  fontWeight: "900"
};

const subtitleStyle = {
  fontSize: "21px",
  lineHeight: "1.6",
  color: "#475569",
  marginBottom: "35px"
};

const primaryBtn = {
  background: "#f97316",
  color: "white",
  padding: "18px 36px",
  border: "none",
  borderRadius: "6px",
  fontSize: "18px",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 10px 25px rgba(249,115,22,0.35)"
};

const loginCard = {
  background: "white",
  padding: "35px",
  borderRadius: "22px",
  width: "430px",
  minHeight: "380px",
  boxShadow: "0 25px 60px rgba(0,0,0,0.16)"
};

const roleGrid = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  marginTop: "22px"
};

const roleBox = {
  padding: "14px 18px",
  borderRadius: "14px",
  cursor: "pointer",
  transition: "0.2s"
};

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginTop: "18px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  fontSize: "16px",
  boxSizing: "border-box"
};

const loginBtn = {
  width: "100%",
  padding: "15px",
  marginTop: "22px",
  borderRadius: "10px",
  border: "none",
  background: "#2563eb",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

const backBtn = {
  width: "100%",
  padding: "13px",
  marginTop: "12px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  background: "white",
  color: "#0f172a",
  fontWeight: "bold",
  cursor: "pointer"
};

const hintStyle = {
  marginTop: "22px",
  background: "#f8fafc",
  padding: "14px",
  borderRadius: "12px",
  color: "#475569",
  fontSize: "14px"
};