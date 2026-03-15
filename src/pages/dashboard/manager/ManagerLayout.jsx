import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";

export default function ManagerLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [pendingCount, setPendingCount] = useState(0);
  const [supportCount, setSupportCount] = useState(0);

  useEffect(() => {
    api
      .get("/rentals/pending")
      .then((response) => setPendingCount(response.data?.length || 0))
      .catch(() => {});

    api
      .get("/support")
      .then((response) => {
        const count = (response.data || []).filter(
          (item) => item.status === "open" || item.status === "in-progress"
        ).length;
        setSupportCount(count);
      })
      .catch(() => {});
  }, [location.pathname]);

  const initials = (user?.name || "M")
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const links = [
    { to: "/manager/dashboard", label: "Dashboard", icon: "📊" },
    { to: "/manager/requests", label: "Requests", icon: "📋", badge: pendingCount },
    { to: "/manager/assets", label: "All Assets", icon: "🏢" },
    { to: "/manager/tenants", label: "All Tenants", icon: "👥" },
    { to: "/manager/payments", label: "Payments", icon: "💰" },
    { to: "/manager/support", label: "Support", icon: "💬", badge: supportCount },
    { to: "/manager/profile", label: "Profile", icon: "👤" },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'Outfit', sans-serif",
        background: "var(--cream)",
      }}
    >
      <div
        style={{
          width: 240,
          minHeight: "100vh",
          background: "#0f1f35",
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          padding: "0 0 24px 0",
        }}
      >
        <div
          style={{
            padding: "24px 20px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 22,
              fontWeight: 700,
              color: "white",
            }}
          >
            Rent<span style={{ color: "#C4622D" }}>Wise</span>
            <span style={{ color: "#C4622D" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 3,
              color: "rgba(255,255,255,0.4)",
              textTransform: "uppercase",
              marginTop: 2,
            }}
          >
            Manager Portal
          </div>
        </div>

        <nav style={{ flex: 1, padding: "16px 12px" }}>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 2,
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase",
              padding: "0 8px",
              marginBottom: 8,
            }}
          >
            Navigation
          </div>

          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 12px",
                  borderRadius: 3,
                  marginBottom: 2,
                  textDecoration: "none",
                  background: active ? "rgba(196,98,45,0.15)" : "transparent",
                  color: active ? "#C4622D" : "rgba(255,255,255,0.65)",
                  fontWeight: active ? 600 : 400,
                  fontSize: 13,
                  borderLeft: active ? "3px solid #C4622D" : "3px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                <span style={{ fontSize: 15 }}>{link.icon}</span>
                <span style={{ flex: 1 }}>{link.label}</span>
                {link.badge > 0 && (
                  <span
                    style={{
                      background: "#C4622D",
                      color: "white",
                      borderRadius: 10,
                      padding: "1px 7px",
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div
          style={{
            padding: "16px 20px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "#1B3A5C",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            <div style={{ overflow: "hidden" }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "white",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user?.name || "Manager"}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.4)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user?.email || "manager@rentwise.com"}
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "none",
              border: "none",
              color: "rgba(255,255,255,0.4)",
              fontSize: 11,
              cursor: "pointer",
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>{children}</div>
    </div>
  );
}
