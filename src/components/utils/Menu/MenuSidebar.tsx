
// File: src/components/utils/Menu/MenuSidebar.tsx

import {
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Workflow,
  X,
} from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import type { UserRole } from "@/data/automations";

// #region CONSTANTS

const profileLabels: Record<UserRole, string> = {
  analyst: "Analista",
  manager: "Gerente",
};

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Automações",
    path: "/automations",
    icon: Workflow,
  },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.2 },
  },
};

const sidebarTransition = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1] as const,
};

// #endregion CONSTANTS

// #region TYPES

interface MenuSidebarProps {
  role: UserRole;
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

// #endregion TYPES

export default function MenuSidebar({
  role,
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
}: MenuSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  // #region HANDLERS

  const handleNavigate = (path: string) => {
    navigate(path);
    onMobileClose();
  };

  const isActiveRoute = (path: string) =>
    location.pathname === path ||
    location.pathname.startsWith(`${path}/`);

  // #endregion HANDLERS

  // #region RENDER

  const renderNavigation = (isCollapsed: boolean) => (
    <nav
      aria-label="Navegação principal"
      className="flex-1 space-y-1 overflow-y-auto p-3"
    >
      {navigationItems.map(({ label, path, icon: Icon }) => {
        const isActive = isActiveRoute(path);

        return (
          <motion.div
            key={path}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleNavigate(path)}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              tooltip={isCollapsed ? { label } : undefined}
              className={[
                "w-full min-w-0 justify-start",
                isCollapsed && "justify-center px-0",
                isActive
                  ? "bg-brand-500/10 text-brand-400"
                  : "text-gray-200 hover:bg-gray-800 hover:text-text",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Icon size={18} strokeWidth={1.8} />

              {!isCollapsed && (
                <span className="whitespace-nowrap">{label}</span>
              )}
            </Button>
          </motion.div>
        );
      })}
    </nav>
  );

  const renderFooter = (isCollapsed: boolean) => (
    <div className="shrink-0 border-t border-gray-700 p-3">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => handleNavigate("/settings")}
        aria-label="Configurações"
        aria-current={isActiveRoute("/settings") ? "page" : undefined}
        tooltip={
          isCollapsed ? { label: "Configurações" } : undefined
        }
        className={[
          "w-full justify-start",
          isCollapsed && "justify-center px-0",
          isActiveRoute("/settings")
            ? "bg-brand-500/10 text-brand-400"
            : "text-gray-200 hover:bg-gray-800 hover:text-text",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Settings size={18} strokeWidth={1.8} />

        {!isCollapsed && (
          <span className="whitespace-nowrap">Configurações</span>
        )}
      </Button>
    </div>
  );

  // #endregion RENDER

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 64 : 300 }}
        transition={sidebarTransition}
        className="
          sticky top-16 hidden h-[calc(100vh-4rem)]
          shrink-0 flex-col overflow-hidden
          border-r border-gray-700 bg-base-background
          lg:flex
        "
      >
        <div
          className={[
            "flex h-16 shrink-0 items-center border-b border-gray-700",
            collapsed ? "justify-center" : "justify-between px-3",
          ].join(" ")}
        >
          {!collapsed && (
            <span
              className={[
                "rounded-md border px-2.5 py-1 text-xs font-medium",
                role === "manager"
                  ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                  : "border-amber-400/20 bg-amber-400/10 text-amber-400",
              ].join(" ")}
            >
              {profileLabels[role]}
            </span>
          )}

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onToggle}
            aria-label={
              collapsed
                ? "Expandir barra lateral"
                : "Recolher barra lateral"
            }
            tooltip={{
              label: collapsed
                ? "Expandir barra lateral"
                : "Recolher barra lateral",
              shortcut: ["Ctrl+B"],
            }}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </Button>
        </div>

        {renderNavigation(collapsed)}
        {renderFooter(collapsed)}
      </motion.aside>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Fechar menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 top-16 z-40 bg-black/50 lg:hidden"
            />

            <motion.aside
              id="mobile-sidebar"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={sidebarTransition}
              className="
                fixed bottom-0 left-0 top-16 z-50
                flex w-70 flex-col
                border-r border-gray-700
                bg-base-background shadow-2xl
                lg:hidden
              "
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-700 px-4">
                <span
                  className={[
                    "rounded-md border px-2.5 py-1 text-xs font-medium",
                    role === "manager"
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                      : "border-amber-400/20 bg-amber-400/10 text-amber-400",
                  ].join(" ")}
                >
                  {profileLabels[role]}
                </span>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onMobileClose}
                  aria-label="Fechar menu"
                >
                  <X size={18} />
                </Button>
              </div>

              {renderNavigation(false)}
              {renderFooter(false)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
