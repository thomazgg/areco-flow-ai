// File: src/app/router.tsx

import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import AppLayout from "@/app/AppLayout";

const AutomationsPage = lazy(() => import("@/pages/AutomationsPage"));
const CreateAutomationPage = lazy(() => import("@/pages/CreateAutomationPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const EditAutomationPage = lazy(() => import("@/pages/EditAutomationPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="text-sm text-gray-100">Carregando...</span>
    </div>
  );
}

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<PageFallback />}>{element}</Suspense>;
}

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
        element: withSuspense(<DashboardPage />),
      },
      {
        path: "/automations",
        element: withSuspense(<AutomationsPage />),
      },
      {
        path: "/automations/new",
        element: withSuspense(<CreateAutomationPage />),
      },
      {
        path: "/automations/:id",
        element: withSuspense(<EditAutomationPage />),
      },
    ],
  },
  {
    path: "*",
    element: withSuspense(<NotFoundPage />),
  },
]);
