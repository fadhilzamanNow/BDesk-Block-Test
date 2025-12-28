import {
  LayoutDashboard,
  Database,
  LayoutGrid,
  Globe,
  Zap,
  GitMerge,
  TerminalSquare,
  Users,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";

const menuGroups = [
  {
    label: "",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
      { name: "Token", icon: Database, href: "/token" },
    ],
  },
  {
    label: "DATA",
    items: [
      { name: "Category", icon: LayoutGrid, href: "/category" },
      { name: "Source", icon: Globe, href: "/source" },
      { name: "Gateway", icon: Zap, href: "/gateway" },
      { name: "Mapper", icon: GitMerge, href: "/mapper" },
    ],
  },
  {
    label: "Gorilla",
    items: [
      { name: "Module Prompt", icon: TerminalSquare, href: "/module-prompt" },
    ],
  },
  {
    label: "SETTING",
    items: [
      { name: "User Management", icon: Users, href: "/user-management" },
      { name: "Role", icon: ShieldCheck, href: "/role" },
    ],
  },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col flex-shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-gray-50/50">
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
            <path
              d="M10 10 H 20 V 20 H 10 Z"
              fill="#567099"
              className="origin-center -rotate-12 translate-y-1"
            />
            <path
              d="M10 10 L 25 10 L 25 25 L 15 35 L 10 35 Z"
              fill="#3B5480"
              style={{ mixBlendMode: "multiply" }}
            />
            <path
              d="M10 8H26C27.1046 8 28 8.89543 28 10V18H18L10 28V8Z"
              fill="#364d79"
            />
          </svg>
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            Vortex
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
        {menuGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            {group.label && (
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">
                {group.label}
              </h4>
            )}

            <nav className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "bg-[#567099] text-white shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "h-4 w-4",
                        isActive ? "text-white" : "text-gray-500"
                      )}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
}
