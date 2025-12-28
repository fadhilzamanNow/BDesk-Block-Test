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
import logo from "@/assets/logo.svg";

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

export function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const location = useLocation();

  return (
    <>
      <div className="h-16 flex items-center px-6 border-b border-gray-50/50">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" />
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
                    onClick={onLinkClick}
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
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col flex-shrink-0">
      <SidebarContent />
    </aside>
  );
}
