// File: src/app/router.tsx

import { createBrowserRouter, Navigate } from "react-router-dom";

import AppLayout from "@/app/AppLayout";

import AutomationsPage from "@/pages/AutomationsPage";
import CreateAutomationPage from "@/pages/CreateAutomationPage";
import DashboardPage from "@/pages/DashboardPage";
import EditAutomationPage from "@/pages/EditAutomationPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/automations",
        element: <AutomationsPage />,
      },
      {
        path: "/automations/new",
        element: <CreateAutomationPage />,
      },
      {
        path: "/automations/:id",
        element: <EditAutomationPage />,
      },
    ],
  },
]);
