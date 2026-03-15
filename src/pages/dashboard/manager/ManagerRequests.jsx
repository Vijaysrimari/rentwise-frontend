import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import api from "../../../utils/api";

export default function ManagerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(null);
  const [toast, setToast] = useState("");

  const load = async () => {
    try {
      const response = await api.get("/rentals/pending");
      setRequests((response.data || []).filter((item) => item.tenant && item.asset));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  const handleApprove = async (id) => {
    try {
      setRemoving(id);
      await api.put(`/rentals/${id}/approve`);
      setTimeout(() => {
        setRequests((prev) => prev.filter((item) => item._id !== id));
        setRemoving(null);
        showToast("Rental approved successfully!");
      }, 400);
    } catch {
      setRemoving(null);
      showToast("Failed to approve. Try again.");
    }
  };

  const handleReject = async (id) => {
    try {
      setRemoving(id);
      await api.put(`/rentals/${id}/reject`, { reason: "Rejected by manager" });
      setTimeout(() => {
        setRequests((prev) => prev.filter((item) => item._id !== id));
        setRemoving(null);
        showToast("Rental request rejected.");
      }, 400);
    } catch {
      setRemoving(null);
      showToast("Failed to reject. Try again.");
    }
  };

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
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
              }}
            >
              Rental <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Requests</em>
            </h1>
          </div>
          <span
            style={{
              background: "rgba(196,98,45,0.1)",
              color: "var(--terra)",
              padding: "6px 14px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {requests.length} pending
          </span>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px", color: "var(--muted)" }}>Loading requests...</div>
        ) : requests.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: 56 }}>📋</div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 22,
                fontWeight: 700,
                color: "var(--ink)",
                marginTop: 14,
              }}
            >
              No Pending Requests
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>All rental requests have been processed.</div>
          </div>
        ) : (
          <div>
            {requests.map((request) => (
              <div
                key={request._id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  background: "white",
                  border: "1.5px solid var(--cream3)",
                  borderRadius: 4,
                  padding: "18px 20px",
                  marginBottom: 12,
                  opacity: removing === request._id ? 0 : 1,
                  transform: removing === request._id ? "translateX(30px)" : "none",
                  transition: "all 0.4s ease",
                }}
              >
                <img
                  src={request.asset?.images?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200"}
                  alt={request.asset?.title}
                  style={{ width: 80, height: 80, borderRadius: 3, objectFit: "cover", flexShrink: 0 }}
                />

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      fontSize: 16,
                      fontWeight: 700,
                      color: "var(--ink)",
                      marginBottom: 2,
                    }}
                  >
                    {request.asset?.title}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>
                    {request.asset?.category} · {request.asset?.location}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12 }}>
                    <span>
                      <strong>{request.tenant?.name}</strong>
                    </span>
                    <span style={{ color: "var(--muted)" }}>{request.tenant?.email}</span>
                    <span style={{ color: "var(--muted)" }}>{request.tenant?.phone || "—"}</span>
                  </div>
                  <div style={{ marginTop: 4, fontSize: 12, color: "var(--muted)" }}>
                    Requested: {new Date(request.createdAt).toLocaleDateString("en-IN")} · ₹{request.rentAmount}/day
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <button
                    onClick={() => handleApprove(request._id)}
                    disabled={removing === request._id}
                    style={{
                      padding: "9px 20px",
                      background: "#2D5016",
                      color: "white",
                      border: "none",
                      borderRadius: 2,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 1,
                      cursor: "pointer",
                      opacity: removing === request._id ? 0.6 : 1,
                    }}
                  >
                    APPROVE
                  </button>
                  <button
                    onClick={() => handleReject(request._id)}
                    disabled={removing === request._id}
                    style={{
                      padding: "9px 20px",
                      background: "transparent",
                      color: "#C4622D",
                      border: "1.5px solid #C4622D",
                      borderRadius: 2,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 1,
                      cursor: "pointer",
                      opacity: removing === request._id ? 0.6 : 1,
                    }}
                  >
                    REJECT
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ManagerLayout>
  );
}
