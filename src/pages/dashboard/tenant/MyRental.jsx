import { useEffect, useMemo, useState } from "react";
import TenantLayout, { TenantHeader } from "./TenantLayout";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";
import "./TenantPages.css";

export default function MyRental() {
  const { user } = useAuth();

  const [rental, setRental] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRental = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get("/rentals/my");

        setRental(res.data);
      } catch (err) {
        console.error("Rental fetch error:", err);
        setRental(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRental();
  }, []);

  const progress = useMemo(() => {
    if (!rental?.startDate || !rental?.endDate) {
      return { total: 0, elapsed: 0, left: 0, pct: 0 };
    }

    const start = new Date(rental.startDate);
    const end = new Date(rental.endDate);
    const today = new Date();

    const total = Math.max(1, Math.ceil((end - start) / 86400000));
    const elapsed = Math.max(0, Math.ceil((today - start) / 86400000));
    const left = Math.max(0, Math.ceil((end - today) / 86400000));
    const pct = Math.min(100, Math.round((elapsed / total) * 100));

    return { total, elapsed, left, pct };
  }, [rental]);

  const details = rental
    ? [
        { lbl: "Rental ID", val: rental._id },
        { lbl: "Property Type", val: rental.asset?.category || "-" },
        { lbl: "Start Date", val: new Date(rental.startDate).toLocaleDateString("en-IN") },
        { lbl: "End Date", val: new Date(rental.endDate).toLocaleDateString("en-IN") },
        { lbl: "Daily Rent", val: `Rs${Number(rental.rentAmount || 0).toLocaleString("en-IN")}` },
        { lbl: "Security Deposit", val: `Rs${Number(rental.securityDeposit || 0).toLocaleString("en-IN")}` },
        { lbl: "Owner", val: rental.owner?.name || "-" },
        { lbl: "Owner Contact", val: rental.owner?.phone || "-" },
      ]
    : [];

  return (
    <TenantLayout user={user}>
      <TenantHeader eyebrow="Tenant Portal" title="My <em>Rental</em>" />

      <div className="t-body">
        {loading ? (
          <div className="t-empty">
            <div className="t-empty-icon">⏳</div>
            <div className="t-empty-title">Loading...</div>
          </div>
        ) : error ? (
          <div className="t-empty">
            <div className="t-empty-icon">⚠️</div>
            <div className="t-empty-title">{error}</div>
          </div>
        ) : !rental ? (
          <div className="t-empty">
            <div className="t-empty-icon">🏠</div>
            <div className="t-empty-title">No Active Rental</div>
            <div className="t-empty-desc">You don't have an active rental. Browse assets to get started.</div>
          </div>
        ) : (
          <>
            <div
              style={{ position: "relative", borderRadius: 3, overflow: "hidden", marginBottom: 24, height: 220 }}
              className="t-fade-up"
            >
              <img
                src={rental.asset?.images?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&auto=format&fit=crop"}
                alt={rental.asset?.title || "Rental Asset"}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />

              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(28,26,20,0.85) 40%, rgba(28,26,20,0.3))" }} />

              <div style={{ position: "absolute", inset: 0, padding: "28px 32px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--forest-lt)", fontWeight: 600, marginBottom: 6 }}>📍 Currently Renting</div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 900, color: "var(--cream)", marginBottom: 4 }}>{rental.asset?.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(245,239,224,0.55)" }}>{rental.asset?.location || "Unknown location"}</div>

                  <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                    <span className="t-badge t-badge-green">
                      <span className="t-bdot" />
                      {rental.asset?.category || "-"}
                    </span>
                    <span style={{ fontSize: 11, color: "rgba(245,239,224,0.4)" }}>
                      {rental._id} · Owner: {rental.owner?.name || "-"}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {[
                    { lbl: "Daily Rent", val: `Rs${Number(rental.rentAmount || 0).toLocaleString("en-IN")}` },
                    { lbl: "Deposit", val: `Rs${Number(rental.securityDeposit || 0).toLocaleString("en-IN")}` },
                    { lbl: "Days Left", val: progress.left },
                    { lbl: "Lease End", val: new Date(rental.endDate).toLocaleDateString("en-IN") },
                  ].map((s) => (
                    <div key={s.lbl} style={{ background: "rgba(245,239,224,0.1)", border: "1px solid rgba(245,239,224,0.12)", padding: "10px 16px", borderRadius: 2, textAlign: "center", backdropFilter: "blur(4px)" }}>
                      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: "var(--terra)" }}>{s.val}</div>
                      <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(245,239,224,0.4)", marginTop: 2 }}>{s.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="t-card t-fade-up" style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div>
                  <div className="t-eyebrow">Lease Progress</div>
                  <div style={{ fontSize: 13, color: "var(--ink2)", fontWeight: 600 }}>
                    {progress.elapsed} of {progress.total} days elapsed - <span style={{ color: "var(--terra)" }}>{progress.left} days remaining</span>
                  </div>
                </div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "var(--terra)" }}>{progress.pct}%</div>
              </div>

              <div style={{ height: 8, background: "var(--cream3)", borderRadius: 4 }}>
                <div style={{ height: "100%", width: `${progress.pct}%`, background: "linear-gradient(to right, var(--forest), var(--terra))", borderRadius: 4, transition: "width 1s ease" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 }}>
              <div className="t-card t-fade-up">
                <div className="t-sec-hdr" style={{ marginBottom: 18 }}>
                  <div className="t-sec-l">
                    <div className="t-eyebrow">Agreement</div>
                    <div className="t-sec-title">Rental <em>Details</em></div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
                  {details.map((d) => (
                    <div key={d.lbl} style={{ padding: "12px 14px", background: "var(--cream)", border: "1px solid var(--cream3)", borderRadius: 2 }}>
                      <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>{d.lbl}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink2)" }}>{d.val}</div>
                    </div>
                  ))}
                </div>

                <div style={{ padding: "14px 16px", background: "var(--cream2)", borderRadius: 2, borderLeft: "3px solid var(--forest)" }}>
                  <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>Terms</div>
                  <div style={{ fontSize: 13, color: "var(--ink2)", lineHeight: 1.6 }}>{rental.terms || "-"}</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </TenantLayout>
  );
}
