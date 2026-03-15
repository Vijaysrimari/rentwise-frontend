import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import api from "../../../utils/api";

export default function ManagerPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    api
      .get("/payments")
      .then((response) => setPayments((response.data || []).filter((item) => item.tenant)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statusColor = {
    paid: { background: "rgba(45,80,22,0.1)", color: "var(--forest)" },
    pending: { background: "rgba(230,168,23,0.1)", color: "#b87a00" },
    overdue: { background: "rgba(196,98,45,0.1)", color: "var(--terra)" },
  };

  const filtered = filter === "all" ? payments : payments.filter((item) => item.status === filter);
  const total = payments.filter((item) => item.status === "paid").reduce((sum, item) => sum + (item.amount || 0), 0);

  return (
    <ManagerLayout>
      <div style={{ padding: "28px 36px" }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>
            Manager Portal
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
            All <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Payments</em>
          </h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Collected", value: `₹${total.toLocaleString("en-IN")}`, color: "var(--forest)" },
            { label: "Pending", value: payments.filter((item) => item.status === "pending").length, color: "#b87a00" },
            { label: "Overdue", value: payments.filter((item) => item.status === "overdue").length, color: "var(--terra)" },
          ].map((card) => (
            <div key={card.label} style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, padding: "18px" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: card.color, fontFamily: "'Playfair Display',serif" }}>
                {loading ? "—" : card.value}
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  marginTop: 4,
                }}
              >
                {card.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {["all", "paid", "pending", "overdue"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              style={{
                padding: "6px 16px",
                border: "1.5px solid",
                borderColor: filter === item ? "var(--terra)" : "var(--cream3)",
                background: filter === item ? "var(--terra)" : "white",
                color: filter === item ? "white" : "var(--ink2)",
                borderRadius: 2,
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>Loading payments...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 48 }}>💰</div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 20,
                fontWeight: 700,
                color: "var(--ink)",
                marginTop: 12,
              }}
            >
              No Payments Yet
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>Payments will appear here once tenants start paying rent.</div>
          </div>
        ) : (
          <div style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--cream2)" }}>
                  {["Tenant", "Amount", "Due Date", "Paid Date", "Method", "Status"].map((header) => (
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
                {filtered.map((payment) => (
                  <tr key={payment._id}>
                    <td style={{ padding: "11px 14px", borderBottom: "1px solid var(--cream3)", fontWeight: 600 }}>
                      {payment.tenant?.name || "—"}
                      <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 400 }}>{payment.tenant?.email}</div>
                    </td>
                    <td style={{ padding: "11px 14px", borderBottom: "1px solid var(--cream3)", fontWeight: 700, color: "var(--terra)" }}>
                      ₹{payment.amount?.toLocaleString("en-IN")}
                    </td>
                    <td style={{ padding: "11px 14px", borderBottom: "1px solid var(--cream3)", color: "var(--muted)" }}>
                      {payment.dueDate ? new Date(payment.dueDate).toLocaleDateString("en-IN") : "—"}
                    </td>
                    <td style={{ padding: "11px 14px", borderBottom: "1px solid var(--cream3)", color: "var(--muted)" }}>
                      {payment.paymentDate ? new Date(payment.paymentDate).toLocaleDateString("en-IN") : "—"}
                    </td>
                    <td style={{ padding: "11px 14px", borderBottom: "1px solid var(--cream3)", textTransform: "capitalize" }}>
                      {payment.method || "—"}
                    </td>
                    <td style={{ padding: "11px 14px", borderBottom: "1px solid var(--cream3)" }}>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: 20,
                          fontSize: 10,
                          fontWeight: 700,
                          ...(statusColor[payment.status] || { background: "var(--cream2)", color: "var(--muted)" }),
                        }}
                      >
                        {payment.status?.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ManagerLayout>
  );
}
