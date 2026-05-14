export default function Sidebar({ role }) {
  return (
    <div style={{ width: "22%", background: "#111", color: "white", padding: "20px" }}>
      <h2>{role} Panel</h2>
      <p style={{ color: "#22c55e" }}>● Live API Connected</p>

      <h3>Components</h3>
      <p>🌡 Temperature</p>
      <p>⚙️ RPM</p>
      <p>💨 Pressure</p>

      {role === "Engineer" && (
        <>
          <h3>Engineer Tools</h3>
          <p>🛠 Maintenance Check</p>
          <p>📈 Fault Analysis</p>
        </>
      )}

      {role === "Manager" && (
        <>
          <h3>Manager View</h3>
          <p>📊 Production Overview</p>
          <p>📁 Report Summary</p>
        </>
      )}
    </div>
  );
}