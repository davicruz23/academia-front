import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import Topbar from "../../components/Dashboard/Topbar";

const DashboardLayout = () => {
  const [sideOpen, setSideOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        sideOpen={sideOpen}
        setSideOpen={setSideOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Topbar setMobileOpen={setMobileOpen} />
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
