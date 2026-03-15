import { useCallback, useEffect, useMemo, useState } from "react";
import TenantLayout, { TenantHeader } from "./TenantLayout";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";
import "./TenantPages.css";

const CATS = ["All", "House", "Furniture", "Tools", "Vehicles", "Tech Asset", "Electronics"];
const LIMIT = 12;

export default function BrowseMore() {
  const { user } = useAuth();

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("default");
  const [selected, setSelected] = useState(null);
  const [requested, setRequested] = useState([]);
  const [error, setError] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");

  const fetchAssets = useCallback(async (query) => {
    const {
      page: nextPage,
      cat: nextCat,
      status: nextStatus,
      sort: nextSort,
      search: nextSearch,
    } = query || { page, cat, status, sort, search };

    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();
      params.append("page", String(nextPage));
      params.append("limit", String(LIMIT));
      if (nextCat !== "All") params.append("category", nextCat);
      if (nextStatus !== "All") params.append("status", nextStatus);
      if (String(nextSearch || "").trim()) params.append("search", String(nextSearch).trim());
      if (nextSort !== "default") params.append("sort", nextSort);

      const res = await api.get(`/assets?${params.toString()}`);

      if (Array.isArray(res.data)) {
        setAssets(res.data);
        setTotal(res.data.length);
      } else {
        setAssets(res.data.assets || []);
        setTotal(res.data.total || 0);
      }
    } catch (err) {
      console.error("Browse assets error:", err);
      const msg = err.response?.data?.message || err.message || "Failed to load assets";
      setError(msg);
      setAssets([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [page, cat, status, sort, search]);

  useEffect(() => {
    fetchAssets({ page, cat, status, sort, search });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, cat, status, sort, fetchAssets]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAssets({ page, cat, status, sort, search });
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, fetchAssets]);

  useEffect(() => {
    setPage(1);
  }, [cat, status, sort, search]);

  const pages = Math.max(1, Math.ceil(total / LIMIT));

  const normalizedAssets = useMemo(
    () =>
      assets.map((asset) => ({
        id: asset._id,
        _id: asset._id,
        name: asset.title,
        cat: asset.category,
        price: Number(asset.rentAmount || 0),
        status: asset.status,
        loc: asset.location || "Chennai Citywide",
        img: asset.images?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop",
      })),
    [assets],
  );

  const handleRequest = async () => {
    if (!selected) return;

    try {
      setRequestLoading(true);
      setRequestError("");

      await api.post(
        "/rentals/request",
        { assetId: selected._id || selected.id },
      );

      setRequested((prev) => [...prev, selected._id || selected.id]);
      setSelected(null);
      setRequestError("");
    } catch (err) {
      console.error("Request rental error:", err);

      const status = err.response?.status;
      const msg = err.response?.data?.message;

      if (status === 401) {
        setRequestError("Session expired. Please login again.");
      } else if (status === 403) {
        setRequestError("You do not have permission to request rentals.");
      } else if (status === 400) {
        setRequestError(msg || "This asset is not available.");
      } else {
        setRequestError(msg || "Failed to send request. Try again.");
      }
    } finally {
      setRequestLoading(false);
    }
  };

  return (
    <TenantLayout user={user}>
      <TenantHeader eyebrow="Tenant Portal" title="Browse <em>Assets</em>" />

      <div className="t-body">
        <style>{`@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>

        <div className="t-filter-bar t-fade-up">
          <div className="t-search-bar">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
            <input placeholder="Search assets..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          <select className="t-filter-sel" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option value="vacant">Available</option>
            <option value="occupied">Occupied</option>
          </select>

          <select className="t-filter-sel" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>

          <div style={{ marginLeft: "auto", fontSize: 12, color: "var(--muted)" }}>
            <strong style={{ color: "var(--terra)" }}>{total}</strong> assets found
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }} className="t-fade-up">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding: "6px 16px",
                borderRadius: 2,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                border: `1.5px solid ${cat === c ? "var(--forest)" : "var(--cream3)"}`,
                background: cat === c ? "var(--forest)" : "var(--white)",
                color: cat === c ? "var(--white)" : "var(--muted)",
                transition: "all 0.2s",
                cursor: "pointer",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="t-asset-grid t-fade-up">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="t-asset-card" style={{ animation: "pulse 1.4s ease-in-out infinite" }}>
                <div className="t-asset-img" style={{ background: "var(--cream3)" }} />
                <div className="t-asset-body">
                  <div style={{ height: 14, background: "var(--cream3)", borderRadius: 2, marginBottom: 8 }} />
                  <div style={{ height: 10, background: "var(--cream3)", borderRadius: 2, marginBottom: 12, width: "70%" }} />
                  <div style={{ height: 28, background: "var(--cream3)", borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>⚠️</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: "var(--ink2)", marginBottom: 8 }}>
              Failed to load assets
            </div>
            <div style={{ fontSize: 13, color: "var(--error)", marginBottom: 20, maxWidth: 400 }}>
              {error}
            </div>
            <button className="btn-forest" onClick={() => fetchAssets({ page, cat, status, sort, search })}>
              Try Again →
            </button>
          </div>
        ) : normalizedAssets.length === 0 ? (
          <div className="t-empty">
            <div className="t-empty-icon">📦</div>
            <div className="t-empty-title">No assets found</div>
            <div className="t-empty-desc">Try adjusting your filters or search term.</div>
          </div>
        ) : (
          <>
            <div className="t-asset-grid t-fade-up">
              {normalizedAssets.map((asset) => (
                <div
                  className="t-asset-card"
                  key={asset.id}
                  onClick={() => {
                    setSelected(asset);
                    setRequestError("");
                  }}
                >
                  <div className="t-asset-img">
                    <img src={asset.img} alt={asset.name} />
                    <div className="t-asset-cat">{asset.cat}</div>
                    <div className="t-asset-status">
                      <span className={`t-badge ${asset.status === "vacant" ? "t-badge-green" : "t-badge-error"}`}>
                        <span className="t-bdot" />{asset.status === "vacant" ? "Available" : "Occupied"}
                      </span>
                    </div>
                    {requested.includes(asset._id || asset.id) && (
                      <div style={{ position: "absolute", inset: 0, background: "rgba(45,80,22,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ color: "var(--white)", fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, textAlign: "center" }}>
                          ✅<br />Request Sent
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="t-asset-body">
                    <div className="t-asset-name">{asset.name}</div>
                    <div className="t-asset-loc">{asset.loc}</div>
                    <div className="t-asset-footer">
                      <div className="t-asset-price">₹{asset.price.toLocaleString()}<span>/day</span></div>
                      <button
                        className={asset.status === "vacant" && !requested.includes(asset.id) ? "btn-forest" : "btn-outline"}
                        style={{ padding: "7px 14px", fontSize: 10 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (asset.status === "vacant" && !requested.includes(asset._id || asset.id)) {
                            setSelected(asset);
                            setRequestError("");
                          }
                        }}
                        disabled={asset.status !== "vacant" || requested.includes(asset._id || asset.id)}
                      >
                        {requested.includes(asset._id || asset.id) ? "✓ Requested" : asset.status === "vacant" ? "Rent →" : "Occupied"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 28 }}>
              <button className="btn-outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</button>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Page {page} of {pages}</div>
              <button className="btn-outline" disabled={page >= pages} onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</button>
            </div>
          </>
        )}
      </div>

      {selected && (
        <div
          className="t-modal-ov"
          onClick={() => {
            setSelected(null);
            setRequestError("");
          }}
        >
          <div className="t-modal" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
            <div className="t-modal-hdr">
              <div className="t-modal-title">{selected.name}</div>
              <button
                className="t-modal-close"
                onClick={() => {
                  setSelected(null);
                  setRequestError("");
                }}
              >
                ✕
              </button>
            </div>
            <div className="t-modal-body">
              <img src={selected.img} alt={selected.name} style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 2, marginBottom: 14 }} />
              <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                <span className="t-badge t-badge-ink">{selected.cat}</span>
                <span className={`t-badge ${selected.status === "vacant" ? "t-badge-green" : "t-badge-error"}`}>
                  <span className="t-bdot" />{selected.status === "vacant" ? "Available" : "Occupied"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
                {[
                  { lbl: "Daily Rent", val: `₹${selected.price.toLocaleString()}` },
                  { lbl: "Category", val: selected.cat },
                  { lbl: "Location", val: selected.loc },
                ].map((d) => (
                  <div key={d.lbl} style={{ padding: "12px", background: "var(--cream2)", borderRadius: 2, textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{d.lbl}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink2)" }}>{d.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "12px 14px", background: "var(--cream2)", borderRadius: 2, borderLeft: "3px solid var(--forest)", fontSize: 13, color: "var(--ink2)", lineHeight: 1.6 }}>
                📋 By clicking "Request Rental", your request will be sent to the owner for approval.
              </div>

              {requestError && (
                <div
                  style={{
                    padding: "10px 14px",
                    borderRadius: 2,
                    marginTop: 12,
                    marginBottom: 12,
                    fontSize: 12,
                    background: "rgba(185,64,64,0.08)",
                    border: "1px solid rgba(185,64,64,0.2)",
                    color: "var(--error)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span>⚠️</span>
                  {requestError}
                  {requestError.toLowerCase().includes("expired") && (
                    <a
                      href="/auth"
                      style={{
                        marginLeft: "auto",
                        color: "var(--terra)",
                        fontWeight: 600,
                        fontSize: 11,
                      }}
                    >
                      Login Again →
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="t-modal-foot">
              <button
                className="btn-outline"
                onClick={() => {
                  setSelected(null);
                  setRequestError("");
                }}
              >
                Cancel
              </button>
              <button
                className="btn-forest"
                onClick={handleRequest}
                disabled={selected?.status === "occupied" || requested.includes(selected?._id || selected?.id) || requestLoading}
                style={{ opacity: requestLoading ? 0.7 : 1 }}
              >
                {requestLoading
                  ? "Sending..."
                  : requested.includes(selected?._id || selected?.id)
                    ? "✓ Request Sent"
                    : selected?.status === "vacant"
                      ? "Request Rental →"
                      : "Currently Occupied"}
              </button>
            </div>
          </div>
        </div>
      )}
    </TenantLayout>
  );
}
