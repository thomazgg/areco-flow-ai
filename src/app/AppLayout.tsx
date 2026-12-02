// File: src/app/AppLayout.tsx

import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import type { UserRole } from "@/data/automations";

import MenuSidebar from "@/components/utils/Menu/MenuSidebar";
import MenuTopbar from "@/components/utils/Menu/MenuTopbar";

export interface AppOutletContext {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export default function AppLayout() {
  const { pathname } = useLocation();
  const isCreatingAutomation = pathname === "/automations/new";

  const [role, setRole] = useState<UserRole>("analyst");
  const outletContext: AppOutletContext = {
    role,
    setRole,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <MenuTopbar role={role} onRoleChange={setRole} />

      <div className="flex flex-1">
        {!isCreatingAutomation && <MenuSidebar />}

        <main className="min-w-0 flex-1">
          <Outlet context={outletContext} />
        </main>
      </div>
    </div>
  );
}
