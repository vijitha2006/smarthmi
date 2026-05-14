import { useEffect, useState } from "react";

export default function Dashboard({ role, setRole }) {
  const allowedViews = {
    Operator: ["Operator"],
    Engineer: ["Operator", "Engineer"],
    Manager: ["Operator", "Engineer", "Manager"]
  };

  const [currentView, setCurrentView] = useState(role);

  const [data, setData] = useState({
    temp: 0,
    rpm: 0,
    pressure: 0
  });

  const [alert, setAlert] = useState({
    msg: "Loading...",
    level: "safe"
  });

  function getAlert(data) {
    if (data.temp > 75) return { msg: "🔥 High Temperature Risk", level: "danger" };
    if (data.rpm < 800) return { msg: "⚠️ RPM Drop Detected", level: "warning" };
    if (data.pressure < 3) return { msg: "🚨 Pressure Instability", level: "danger" };
    return { msg: "✅ System Normal", level: "safe" };
  }

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch("http://localhost:5000/sensor-data");
        const newData = await response.json();

        setData(newData);
        setAlert(getAlert(newData));
      } catch (error) {
        setAlert({ msg: "⚠️ Backend connection failed", level: "warning" });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={dashboardStyle}>
      <div style={topBarStyle}>
        <div>
          <h1 style={{ margin: 0 }}>Adaptive Industrial Dashboard</h1>
          <p style={{ marginTop: "6px", color: "#64748b" }}>
            Logged in as: <b>{role}</b> | Viewing: <b>{currentView}</b>
          </p>
        </div>

        <button onClick={() => setRole(null)} style={backBtnStyle}>
          ← Logout / Change Role
        </button>
      </div>

      <div style={switchBoxStyle}>
        {allowedViews[role].map((view) => (
          <button
            key={view}
            onClick={() => setCurrentView(view)}
            style={{
              ...switchBtnStyle,
              background: currentView === view ? "#2563eb" : "#e2e8f0",
              color: currentView === view ? "white" : "#0f172a"
            }}
          >
            {view} View
          </button>
        ))}
      </div>

      <div
        style={{
          ...alertStyle,
          background:
            alert.level === "danger"
              ? "#dc2626"
              : alert.level === "warning"
              ? "#f59e0b"
              : "#16a34a"
        }}
      >
        {alert.msg}
      </div>

      {currentView === "Operator" && (
        <div style={cardContainerStyle}>
          <SensorCard title="🌡 Temperature" value={`${data.temp}°C`} desc="Cooling system monitoring" />
          <SensorCard title="⚙️ RPM" value={data.rpm} desc="Motor rotation analysis" />
          <SensorCard title="💨 Pressure" value={data.pressure} desc="Flow stability detection" />
        </div>
      )}

      {currentView === "Engineer" && (
        <div style={cardContainerStyle}>
          <SensorCard title="🛠 Maintenance Risk" value={data.temp > 75 ? "High" : "Normal"} desc="Fault prediction support" />
          <SensorCard title="📈 Machine Health" value={data.rpm < 800 ? "Unstable" : "Stable"} desc="Motor condition analysis" />
          <SensorCard title="🔍 Pressure Diagnosis" value={data.pressure < 3 ? "Leak Risk" : "Normal"} desc="Pipeline issue detection" />
        </div>
      )}

      {currentView === "Manager" && (
        <div style={cardContainerStyle}>
          <SensorCard title="📊 Production Status" value="Active" desc="Overall plant operation" />
          <SensorCard title="✅ System Efficiency" value="87%" desc="Estimated operational efficiency" />
          <SensorCard title="🚨 Active Alerts" value={alert.level === "safe" ? "0" : "1"} desc="Current critical alerts" />
        </div>
      )}
    </div>
  );
}

function SensorCard({ title, value, desc }) {
  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <h1>{value}</h1>
      <p>{desc}</p>
    </div>
  );
}

const dashboardStyle = {
  flex: 1,
  padding: "30px",
  background: "#f1f5f9",
  minHeight: "100vh",
  fontFamily: "Arial"
};

const topBarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px"
};

const backBtnStyle = {
  padding: "12px 18px",
  border: "none",
  borderRadius: "10px",
  background: "#0f172a",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};

const switchBoxStyle = {
  display: "flex",
  gap: "12px",
  marginBottom: "20px"
};

const switchBtnStyle = {
  padding: "10px 16px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
};

const alertStyle = {
  padding: "16px",
  marginBottom: "25px",
  borderRadius: "12px",
  color: "white",
  fontSize: "18px",
  fontWeight: "bold"
};

const cardContainerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "25px"
};

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "18px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.12)"
};