
import { useCallback, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import type { UserRole } from "@/data/automations";

import MenuSidebar from "@/components/utils/Menu/MenuSidebar";
import MenuTopbar from "@/components/utils/Menu/MenuTopbar";

import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";

export interface AppOutletContext {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export default function AppLayout() {
  const { pathname } = useLocation();

  const isCreatingAutomation = pathname === "/automations/new";

  const [role, setRole] = useState<UserRole>("analyst");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((current) => !current);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((current) => !current);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useGlobalShortcuts(toggleSidebar);

  const outletContext: AppOutletContext = {
    role,
    setRole,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <MenuTopbar
        role={role}
        onRoleChange={setRole}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={toggleMobileMenu}
      />

      <div className="flex flex-1">
        {!isCreatingAutomation && (
          <MenuSidebar
            role={role}
            collapsed={sidebarCollapsed}
            onToggle={toggleSidebar}
            mobileOpen={mobileMenuOpen}
            onMobileClose={closeMobileMenu}
          />
        )}

        <main className="min-w-0 flex-1">
          <Outlet context={outletContext} />
        </main>
      </div>
    </div>
  );
}
