import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Workflow,
  Layers3,
  PanelLeftClose,
  PanelLeftOpen,
  Boxes,
} from "lucide-react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "WORKSPACE",
    items: [
      {
        label: "Endpoints",
        path: "/dashboard/endpoints",
        icon: Workflow,
      },
      {
        label: "Collections",
        path: "/dashboard/collections",
        icon: Layers3,
      },
    ],
  },
];

export default function Sidebar({ collapsed, onToggle, onNavigate }) {
  return (
    <aside
      className={`relative flex h-screen shrink-0 flex-col border-r border-white/10 bg-graphite text-white transition-[width] duration-300 ${
        collapsed ? "w-(--sidebar-collapsed-width)" : "w-(--sidebar-width)"
      }`}
    >
      {/* Brand */}
      <div className="flex h-(--header-height) shrink-0 items-center gap-3 border-b border-white/10 px-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-acid text-obsidian">
          <Boxes size={21} strokeWidth={2.2} />
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <h1 className="truncate font-display text-base font-bold tracking-tight">
              MockAPI Studio
            </h1>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              Developer workspace
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-7">
        {navigation.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <p className="mb-3 px-3 font-mono text-[10px] font-medium tracking-[0.16em] text-white/35">
                {group.title}
              </p>
            )}

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `group relative flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-200 ${
                        isActive
                          ? "bg-acid font-semibold text-obsidian"
                          : "text-white/65 hover:bg-white/5 hover:text-white"
                      } ${collapsed ? "justify-center" : ""}`
                    }
                  >
                    <Icon size={19} strokeWidth={1.8} />

                    {!collapsed && <span>{item.label}</span>}

                    {collapsed && (
                      <span className="pointer-events-none absolute left-full z-50 ml-3 whitespace-nowrap rounded-md bg-obsidian px-3 py-2 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                        {item.label}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-10 w-full items-center justify-center gap-3 rounded-lg text-white/55 transition-colors hover:bg-white/5 hover:text-white"
        >
          {collapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <>
              <PanelLeftClose size={19} />
              <span className="text-xs font-medium">Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
