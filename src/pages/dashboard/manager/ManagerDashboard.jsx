import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import api from "../../../utils/api";

export default function ManagerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/dashboard/manager")
      .then((response) => setData(response.data || null))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <ManagerLayout>
      <div style={{ padding: "28px 36px" }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "var(--muted)",
            marginBottom: 4,
          }}
        >
          Manager Portal
        </div>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 28,
            fontWeight: 700,
            color: "var(--ink)",
            marginBottom: 24,
          }}
        >
          Operations <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Overview</em>
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 16,
            marginBottom: 28,
          }}
        >
          {[
            { label: "Total Assets", value: data?.totalAssets || 0, icon: "🏢" },
            { label: "Pending Requests", value: data?.pendingRequests || 0, icon: "📋", color: "#e6a817" },
            { label: "Active Rentals", value: data?.activeRentals || 0, icon: "✅", color: "var(--forest)" },
            { label: "Open Support", value: data?.openSupport || 0, icon: "💬", color: "#e05252" },
          ].map((card) => (
            <div
              key={card.label}
              style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, padding: "20px 18px" }}
            >
              <div style={{ fontSize: 24 }}>{card.icon}</div>
              <div
                style={{
                  fontSize: 34,
                  fontFamily: "'Playfair Display',serif",
                  fontWeight: 700,
                  color: card.color || "var(--ink)",
                  margin: "6px 0 2px",
                }}
              >
                {loading ? "-" : card.value}
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  color: "var(--muted)",
                }}
              >
                {card.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, padding: "20px", marginBottom: 20 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
            Recent Pending Requests
          </div>

          {(data?.recentRequests || []).length === 0 ? (
            <div style={{ textAlign: "center", padding: "24px", color: "var(--muted)", fontSize: 13 }}>
              No pending requests right now.
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--cream2)" }}>
                  {["Tenant", "Asset", "Location", "Rent", "Requested"].map((header) => (
                    <th
                      key={header}
                      style={{
                        padding: "9px 12px",
                        textAlign: "left",
                        fontSize: 10,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        fontWeight: 600,
                      }}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(data?.recentRequests || []).map((request) => (
                  <tr key={request._id}>
                    <td style={{ padding: "11px 12px", borderBottom: "1px solid var(--cream3)" }}>
                      <div style={{ fontWeight: 600 }}>{request.tenant?.name}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)" }}>{request.tenant?.email}</div>
                    </td>
                    <td style={{ padding: "11px 12px", borderBottom: "1px solid var(--cream3)" }}>{request.asset?.title}</td>
                    <td style={{ padding: "11px 12px", borderBottom: "1px solid var(--cream3)", color: "var(--muted)" }}>{request.asset?.location}</td>
                    <td style={{ padding: "11px 12px", borderBottom: "1px solid var(--cream3)", color: "var(--terra)", fontWeight: 600 }}>
                      ₹{request.rentAmount}/day
                    </td>
                    <td style={{ padding: "11px 12px", borderBottom: "1px solid var(--cream3)", color: "var(--muted)" }}>
                      {new Date(request.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </ManagerLayout>
  );
}
