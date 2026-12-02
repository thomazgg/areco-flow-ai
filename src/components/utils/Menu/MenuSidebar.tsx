
import {
  LayoutDashboard,
  Plus,
} from "lucide-react";
import { motion, type Variants } from "motion/react";
import { NavLink } from "react-router-dom";

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Criar automação",
    path: "/automations/new",
    icon: Plus,
  },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.12 },
  },
};

export default function MenuSidebar() {
  return (
    <aside className="
      hidden min-h-screen w-75 shrink-0
      flex-col border-r border-gray-700
      bg-base-background
      lg:flex
    ">
      <nav className="flex-1 space-y-1">
        <motion.p
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="
            flex h-16 p-3 items-center
            border-b border-gray-700
            sb7 uppercase tracking-wider text-gray-100
          "
        >
          Workspace
        </motion.p>

        <div className="p-3">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.path}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      "flex min-h-11 items-center gap-3",
                      "rounded-xl px-3 py-2.5",
                      "text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "bg-brand-500/10 text-brand-400"
                        : "text-gray-200 hover:bg-gray-800 hover:text-text",
                    ].join(" ")
                  }
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              </motion.div>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
