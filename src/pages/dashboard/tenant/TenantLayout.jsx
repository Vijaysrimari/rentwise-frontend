import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";
import "./TenantPages.css";

const NAV = [
  { label: "My Home", icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", to: "/tenant/dashboard" },
  { label: "My Rental", icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", to: "/tenant/rental" },
  { label: "Payments", icon: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", to: "/tenant/payments", badgeKey: "payments" },
  { label: "Browse More", icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z", to: "/tenant/browse" },
  { label: "Support", icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", to: "/tenant/support" },
  { label: "Profile", icon: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", to: "/tenant/profile" },
];

export function TenantSidebar() {
  const { user, logout } = useAuth();
  const [pendingPayments, setPendingPayments] = useState(0);

  const name = user?.name || "Tenant";
  const email = user?.email || "tenant@rentwise.com";
  const ini = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  useEffect(() => {
    const fetchPendingCount = async () => {
      const userId = user?.id || user?._id;
      if (!userId) {
        setPendingPayments(0);
        return;
      }

      try {
        const response = await api.get("/payments/pending-count", {
          params: { tenant: userId },
        });

        const count = Number(response?.data?.count || 0);
        setPendingPayments(Number.isFinite(count) ? count : 0);
      } catch (error) {
        console.error("Failed to fetch pending payments count", error);
        setPendingPayments(0);
      }
    };

    fetchPendingCount();
  }, [user?.id, user?._id]);

  return (
    <aside className="t-sb">
      <div className="t-sb-logo">
        <div className="t-sb-logo-text">Rent<span>Wise</span>.</div>
        <div className="t-sb-role">Tenant Portal</div>
      </div>
      <nav className="t-sb-nav">
        <div className="t-sb-sec">Navigation</div>
        {NAV.map((item) => {
          const badge = item.badgeKey === "payments" && pendingPayments > 0 ? pendingPayments : null;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `t-sb-item${isActive ? " active" : ""}`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
              {item.label}
              {badge ? <span className="t-sb-badge">{badge}</span> : null}
            </NavLink>
          );
        })}
      </nav>
      <div className="t-sb-foot">
        <div className="t-sb-user">
          <div className="t-sb-avatar">{ini}</div>
          <div>
            <div className="t-sb-name">{name}</div>
            <div className="t-sb-email">{email}</div>
          </div>
        </div>
        <button className="t-sb-logout" onClick={logout}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
}

export function TenantHeader({ eyebrow, title, children }) {
  return (
    <header className="t-hdr">
      <div className="t-hdr-l">
        <div className="t-hdr-eyebrow">{eyebrow || "Tenant Portal"}</div>
        <div className="t-hdr-title" dangerouslySetInnerHTML={{ __html: title || "Dashboard" }} />
      </div>
      <div className="t-hdr-r">
        {children}
        <div className="t-icon-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="notif-dot" />
        </div>
      </div>
    </header>
  );
}

export default function TenantLayout({ children }) {
  return (
    <div className="t-layout">
      <TenantSidebar />
      <div className="t-main">{children}</div>
    </div>
  );
}
