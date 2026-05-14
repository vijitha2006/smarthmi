import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import RolePage from "./pages/RolePage";

function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return <RolePage setRole={setRole} />;
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar role={role} />
      <Dashboard role={role} setRole={setRole} />
    </div>
  );
}

export default App;