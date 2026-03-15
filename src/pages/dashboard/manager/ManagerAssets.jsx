import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import api from "../../../utils/api";

export default function ManagerAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    api
      .get("/assets?limit=100")
      .then((response) => setAssets(Array.isArray(response.data) ? response.data : response.data.assets || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", "House", "Furniture", "Tools", "Vehicles", "Tech Asset", "Electronics"];
  const filtered = assets.filter((asset) => {
    const matchCategory = category === "All" || asset.category === category;
    const matchSearch = !search || asset.title?.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const statusColor = {
    vacant: "#2D5016",
    occupied: "#C4622D",
    maintenance: "#e6a817",
  };

  return (
    <ManagerLayout>
      <div style={{ padding: "28px 36px" }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>
            Manager Portal
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
            All <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Assets</em>
          </h1>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <input
            style={{
              padding: "8px 14px",
              border: "1.5px solid var(--cream3)",
              borderRadius: 2,
              fontSize: 13,
              width: 220,
              background: "white",
            }}
            placeholder="Search assets..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div style={{ display: "flex", gap: 6 }}>
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                style={{
                  padding: "7px 14px",
                  border: "1.5px solid",
                  borderColor: category === item ? "var(--terra)" : "var(--cream3)",
                  background: category === item ? "var(--terra)" : "white",
                  color: category === item ? "white" : "var(--ink2)",
                  borderRadius: 2,
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>Loading assets...</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
            {filtered.map((asset) => (
              <div
                key={asset._id}
                style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, overflow: "hidden" }}
              >
                <img
                  src={asset.images?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400"}
                  alt={asset.title}
                  style={{ width: "100%", height: 160, objectFit: "cover" }}
                />
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>
                      {asset.title}
                    </div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: 10,
                        background: `${statusColor[asset.status]}20`,
                        color: statusColor[asset.status],
                        flexShrink: 0,
                        marginLeft: 8,
                      }}
                    >
                      {asset.status?.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
                    {asset.category} · {asset.location}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--terra)" }}>₹{asset.rentAmount}/day</div>
                  {asset.currentTenant && (
                    <div style={{ marginTop: 8, fontSize: 11, color: "var(--forest)", fontWeight: 600 }}>Occupied</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px", color: "var(--muted)" }}>No assets found.</div>
        )}
      </div>
    </ManagerLayout>
  );
}
