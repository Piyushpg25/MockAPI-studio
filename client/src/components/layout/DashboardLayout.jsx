
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Escape key for mobile navigation
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Toggle desktop sidebar
  const handleSidebarToggle = () => {
    setCollapsed((previous) => !previous);
  };

  // Toggle mobile sidebar
  const handleMobileMenu = () => {
    setMobileMenuOpen((previous) => !previous);
  };

  // Close mobile sidebar
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-ivory">

      {/* Desktop Sidebar */}
      <div className="hidden shrink-0 lg:block">
        <Sidebar
          collapsed={collapsed}
          onToggle={handleSidebarToggle}
        />
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-obsidian/50 backdrop-blur-[2px]"
          />

          <div className="relative z-10">
            <Sidebar
              collapsed={false}
              onToggle={closeMobileMenu}
              onNavigate={closeMobileMenu}
            />
          </div>

        </div>
      )}

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">

        <Navbar onMenuClick={handleMobileMenu} />

        <div className="min-w-0 flex-1">
          <Outlet />
        </div>

      </div>
    </div>
  );
}
