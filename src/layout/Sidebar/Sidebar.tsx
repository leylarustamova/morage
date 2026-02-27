"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import "./Sidebar.scss"

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

interface NavItem {
  label: string
  icon: string
  href: string
  exact?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", icon: "⊞", href: "/", exact: true },
  { label: "Analytics", icon: "⟁", href: "/analytics" },
  { label: "Reports", icon: "◫", href: "/reports" },
  { label: "Employees", icon: "⊕", href: "/employees" },
  { label: "Projects", icon: "◈", href: "/projects" },
  { label: "Departments", icon: "⊗", href: "/departments" },
  { label: "Settings", icon: "⊛", href: "/settings" },
  { label: "Security", icon: "⊜", href: "/security" },
]

const Sidebar = ({ collapsed, onToggle }: SidebarProps) => {
  const pathname = usePathname()

  const isActive = (item: NavItem) => {
    if (item.exact) return pathname === item.href
    return pathname.startsWith(item.href)
  }

  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-mark">
          <img src="/vercel.svg" alt="Logo" />
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar__link ${
              isActive(item) ? "sidebar__link--active" : ""
            }`}
          >
            <span className="sidebar__icon">{item.icon}</span>
            {!collapsed && (
              <span className="sidebar__label">{item.label}</span>
            )}
            <span className="sidebar__link-indicator" />
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar__footer">
        {!collapsed && (
          <div className="sidebar__user">
            <div className="sidebar__avatar">LR</div>
            <div className="sidebar__user-info">
              <strong>Leyla R.</strong>
              <span>Super Admin</span>
            </div>
          </div>
        )}

        <button
          className="sidebar__toggle"
          onClick={onToggle}
        >
          {collapsed ? "›" : "‹"}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar