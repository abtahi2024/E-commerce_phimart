import { useState } from "react";
import Navbar from "../components/Deshboard/Navbar";
import StatCard from "../components/Deshboard/StatCard";
import { FiPackage } from "react-icons/fi";
import Sidebar from "../components/Deshboard/sidebar";
import { Outlet } from "react-router";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="drawer lg:drawer-open">
      {/* mobile drawer */}
      <input
        id="drawer-toggle"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={toggleSidebar}
      />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <Navbar sidebarOpen={sidebarOpen} />
        {/* main content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
      {/* sidebar */}
      <Sidebar />
    </div>
  );
}
