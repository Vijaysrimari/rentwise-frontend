import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import api from "../../../utils/api";

export default function ManagerTenants() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api
      .get("/tenants")
      .then((response) => setTenants((response.data || []).filter((item) => item.rental?.asset)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <ManagerLayout>
      <div style={{ padding: "28px 36px" }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>
            Manager Portal
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
            All <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Tenants</em>
          </h1>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>Loading tenants...</div>
        ) : tenants.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: 56 }}>👥</div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 22,
                fontWeight: 700,
                color: "var(--ink)",
                marginTop: 14,
              }}
            >
              No Active Tenants
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>
              Tenants appear here after rental requests are approved.
            </div>
          </div>
        ) : (
          <div style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--cream2)" }}>
                  {["Tenant", "Email", "Phone", "Rented Asset", "Owner", "Status", "Action"].map((header) => (
                    <th
                      key={header}
                      style={{
                        padding: "10px 14px",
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
                {tenants.map((tenant) => (
                  <tr key={tenant._id}>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: "50%",
                            background: "#1B3A5C",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: 12,
                            flexShrink: 0,
                          }}
                        >
                          {tenant.name
                            .split(" ")
                            .map((name) => name[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <span style={{ fontWeight: 600 }}>{tenant.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)", color: "var(--muted)" }}>{tenant.email}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)" }}>{tenant.phone || "—"}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)" }}>
                      <div style={{ fontWeight: 600 }}>{tenant.rental?.asset?.title || "—"}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)" }}>{tenant.rental?.asset?.location}</div>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)", color: "var(--muted)" }}>{tenant.owner || "—"}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)" }}>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: 20,
                          fontSize: 10,
                          fontWeight: 700,
                          background: tenant.rental?.status === "active" ? "rgba(45,80,22,0.1)" : "rgba(196,98,45,0.1)",
                          color: tenant.rental?.status === "active" ? "var(--forest)" : "var(--terra)",
                        }}
                      >
                        {tenant.rental?.status?.toUpperCase() || "—"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--cream3)" }}>
                      <button
                        onClick={() => setSelected(tenant)}
                        style={{
                          padding: "5px 12px",
                          background: "none",
                          border: "1.5px solid var(--cream3)",
                          borderRadius: 2,
                          fontSize: 11,
                          cursor: "pointer",
                          color: "var(--ink2)",
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              background: "var(--cream)",
              borderRadius: 4,
              padding: 28,
              maxWidth: 420,
              width: "90%",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700 }}>Tenant Details</div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer" }}>
                X
              </button>
            </div>
            {[
              ["Name", selected.name],
              ["Email", selected.email],
              ["Phone", selected.phone || "—"],
              ["Address", selected.address || "—"],
              ["Asset", selected.rental?.asset?.title || "—"],
              ["Location", selected.rental?.asset?.location || "—"],
              ["Rent", `₹${selected.rental?.rentAmount || 0}/day`],
              ["Status", selected.rental?.status || "—"],
              ["Owner", selected.owner || "—"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: "1px solid var(--cream3)",
                  fontSize: 13,
                }}
              >
                <span style={{ color: "var(--muted)" }}>{label}</span>
                <span style={{ fontWeight: 600, color: "var(--ink2)" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </ManagerLayout>
  );
}
