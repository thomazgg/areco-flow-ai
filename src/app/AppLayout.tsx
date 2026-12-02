// File: src/components/layout/AppLayout.tsx

import { Outlet, useLocation } from "react-router-dom";

import MenuSidebar from "@/components/utils/Menu/MenuSidebar";
import MenuTopbar from "@/components/utils/Menu/MenuTopbar";

export default function AppLayout() {
  const { pathname } = useLocation();

  const isCreatingAutomation = pathname === "/automations/new";

  return (
    <div className="flex min-h-screen flex-col">
      <MenuTopbar />

      <div className="flex flex-1">
        {!isCreatingAutomation && <MenuSidebar />}

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
