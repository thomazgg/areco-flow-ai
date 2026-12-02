import { Outlet } from "react-router-dom";

import MenuSidebar from "@/components/utils/Menu/MenuSidebar";
import MenuTopbar from "@/components/utils/Menu/MenuTopbar";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <MenuTopbar />

      <div className="flex flex-1">
        <MenuSidebar />

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
