import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d}/>
  </svg>
);

const userNav = [
  { label: "Overview",       icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",  to: "/user/dashboard" },
  { label: "Browse Assets",  icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z", to: "/user/assets" },
  { label: "My Rentals",     icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", to: "/user/rentals", badge: 2 },
  { label: "Payments",       icon: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", to: "/user/payments" },
  { label: "Profile",        icon: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", to: "/user/profile" },
];

const adminNav = [
  { label: "Dashboard",      icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",  to: "/admin/dashboard" },
  { label: "Assets",         icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z", to: "/admin/assets" },
  { label: "Tenants",        icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",        to: "/admin/tenants" },
  { label: "Rentals",        icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", to: "/admin/rentals", badge: 3 },
  { label: "Payments",       icon: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", to: "/admin/payments" },
  { label: "Reports",        icon: "M18 20V10M12 20V4M6 20v-6",                          to: "/admin/reports" },
];

export default function Sidebar({ role = "user", user = {} }) {
  const { user: authUser, logout } = useAuth();
  const effectiveUser = user?.name ? user : (authUser || {});
  const effectiveRole = role || effectiveUser.role || "user";
  const nav = effectiveRole === "admin" ? adminNav : userNav;
  const initials = (effectiveUser.name || "U").split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <a href="/">Rent<span>Wise</span>.</a>
        <div className="sidebar-role">{effectiveRole === "admin" ? "Admin Panel" : "User Portal"}</div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">{effectiveRole === "admin" ? "Management" : "Navigation"}</div>
        {nav.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon}/>
            </svg>
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">{initials}</div>
          <div>
            <div className="user-name">{effectiveUser.name || "User"}</div>
            <div className="user-email">{effectiveUser.email || "user@rentwise.com"}</div>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
}
