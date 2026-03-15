import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import api from "../../../utils/api";

export default function ManagerSupport() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState(null);
  const [toast, setToast] = useState("");

  const load = () => {
    api
      .get("/support")
      .then((response) => setTickets((response.data || []).filter((item) => item.tenant)))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  const updateStatus = async (id, status) => {
    try {
      setUpdating(id);
      await api.put(`/support/${id}`, {
        status,
        ...(status === "resolved" && { resolvedAt: new Date() }),
      });

      setTickets((prev) => prev.map((item) => (item._id === id ? { ...item, status } : item)));
      showToast(status === "resolved" ? "Ticket resolved!" : "Ticket updated to in-progress.");
    } catch {
      showToast("Failed to update ticket.");
    } finally {
      setUpdating(null);
    }
  };

  const priorityColor = {
    high: { background: "rgba(196,98,45,0.1)", color: "var(--terra)" },
    medium: { background: "rgba(230,168,23,0.1)", color: "#b87a00" },
    low: { background: "rgba(45,80,22,0.1)", color: "var(--forest)" },
  };

  const statusColor = {
    open: { background: "rgba(230,168,23,0.1)", color: "#b87a00" },
    "in-progress": { background: "rgba(27,58,92,0.1)", color: "#1B3A5C" },
    resolved: { background: "rgba(45,80,22,0.1)", color: "var(--forest)" },
  };

  const filtered = filter === "all" ? tickets : tickets.filter((item) => item.status === filter);

  return (
    <ManagerLayout>
      {toast && (
        <div
          style={{
            position: "fixed",
            top: 20,
            right: 20,
            background: "var(--ink)",
            color: "white",
            padding: "12px 20px",
            borderRadius: 4,
            fontSize: 13,
            zIndex: 9999,
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          {toast}
        </div>
      )}

      <div style={{ padding: "28px 36px" }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>
            Manager Portal
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
            Support <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Tickets</em>
          </h1>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["all", "open", "in-progress", "resolved"].map((item) => (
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
              {item === "in-progress" ? "In Progress" : item}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>Loading tickets...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: 56 }}>💬</div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 22,
                fontWeight: 700,
                color: "var(--ink)",
                marginTop: 14,
              }}
            >
              No Support Tickets
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>No support tickets yet.</div>
          </div>
        ) : (
          <div>
            {filtered.map((ticket) => (
              <div
                key={ticket._id}
                style={{
                  background: "white",
                  border: "1.5px solid var(--cream3)",
                  borderRadius: 4,
                  padding: "18px 20px",
                  marginBottom: 12,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: "'Playfair Display',serif",
                        fontSize: 15,
                        fontWeight: 700,
                        color: "var(--ink)",
                        marginBottom: 4,
                      }}
                    >
                      {ticket.title}
                    </div>
                    <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                      <span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700, ...(priorityColor[ticket.priority] || {}) }}>
                        {ticket.priority?.toUpperCase()}
                      </span>
                      <span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700, ...(statusColor[ticket.status] || {}) }}>
                        {ticket.status === "in-progress" ? "IN PROGRESS" : ticket.status?.toUpperCase()}
                      </span>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: 10,
                          fontSize: 10,
                          background: "var(--cream2)",
                          color: "var(--muted)",
                        }}
                      >
                        {ticket.category?.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{ticket.desc}</div>
                    <div style={{ marginTop: 8, fontSize: 12, color: "var(--muted)" }}>
                      {ticket.tenant?.name} · {ticket.tenant?.email} · {new Date(ticket.createdAt).toLocaleDateString("en-IN")}
                    </div>
                  </div>

                  {ticket.status !== "resolved" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginLeft: 16 }}>
                      {ticket.status === "open" && (
                        <button
                          onClick={() => updateStatus(ticket._id, "in-progress")}
                          disabled={updating === ticket._id}
                          style={{
                            padding: "7px 14px",
                            background: "#1B3A5C",
                            color: "white",
                            border: "none",
                            borderRadius: 2,
                            fontSize: 11,
                            fontWeight: 700,
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                          }}
                        >
                          Mark In Progress
                        </button>
                      )}
                      <button
                        onClick={() => updateStatus(ticket._id, "resolved")}
                        disabled={updating === ticket._id}
                        style={{
                          padding: "7px 14px",
                          background: "var(--forest)",
                          color: "white",
                          border: "none",
                          borderRadius: 2,
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Mark Resolved
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ManagerLayout>
  );
}
