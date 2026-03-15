import { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import "../Dashboard.css";
import { useAuth } from "../../../context/useAuth";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const cats = ["All", "House", "Furniture", "Tools", "Vehicles", "Tech Asset", "Electronics"];

export default function BrowseAssets() {
  const { user } = useAuth();
  const currentUser = user || {};
  const [allAssets, setAllAssets] = useState([]);
  const [isLoadingAssets, setIsLoadingAssets] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("default");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setIsLoadingAssets(true);
        const response = await axios.get(`${API_BASE_URL}/assets`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

        const normalizedAssets = (Array.isArray(response.data) ? response.data : []).map((asset) => ({
          id: asset._id || asset.id,
          name: asset.name,
          cat: "Asset",
          price: Number(asset.rentAmount || 0),
          img: asset.imageUrl || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&auto=format&fit=crop",
          status: asset.status || "vacant",
          loc: asset.location || "Unknown",
        }));

        setAllAssets(normalizedAssets);
      } catch (error) {
        console.error("Failed to fetch assets", error);
        setAllAssets([]);
      } finally {
        setIsLoadingAssets(false);
      }
    };

    fetchAssets();
  }, []);

  let filtered = allAssets.filter(a => {
    const matchCat    = cat === "All" || a.cat === cat;
    const matchStatus = status === "All" || a.status === status;
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchStatus && matchSearch;
  });
  if (sort === "low")  filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sort === "high") filtered = [...filtered].sort((a,b) => b.price - a.price);

  return (
    <div className="dash-layout">
      <Sidebar role={currentUser.role} user={currentUser}/>
      <div className="dash-main">

        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">User Portal</div>
            <div className="header-page-title">Browse <em style={{fontStyle:"italic",color:"var(--terra)"}}>Assets</em></div>
          </div>
          <div className="header-right">
            <div className="header-icon-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span className="notif-dot"/>
            </div>
          </div>
        </header>

        <div className="dash-body">

          {/* Filters */}
          <div className="filter-bar fade-up">
            <div className="search-input-bar" style={{maxWidth:280}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input placeholder="Search assets..." value={search} onChange={e=>setSearch(e.target.value)}/>
            </div>
            <select className="filter-select" value={cat} onChange={e=>setCat(e.target.value)}>
              {cats.map(c=><option key={c}>{c}</option>)}
            </select>
            <select className="filter-select" value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="All">All Status</option>
              <option value="vacant">Vacant</option>
              <option value="occupied">Occupied</option>
            </select>
            <select className="filter-select" value={sort} onChange={e=>setSort(e.target.value)}>
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
            </select>
            <div style={{marginLeft:"auto",fontSize:12,color:"var(--muted)"}}>
              <strong style={{color:"var(--terra)"}}>{filtered.length}</strong> assets found
            </div>
          </div>

          {/* Category pills */}
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:24}}>
            {cats.map(c => (
              <button key={c} onClick={()=>setCat(c)}
                style={{
                  padding:"6px 16px",borderRadius:2,cursor:"pointer",
                  fontSize:11,fontWeight:600,letterSpacing:1.5,textTransform:"uppercase",
                  border:`1.5px solid ${cat===c?"var(--terra)":"var(--cream3)"}`,
                  background:cat===c?"var(--terra)":"var(--white)",
                  color:cat===c?"var(--white)":"var(--muted)",
                  transition:"all 0.2s"
                }}>
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          {isLoadingAssets ? (
            <div className="empty-state">
              <div style={{width:26,height:26,border:"2px solid var(--cream3)",borderTopColor:"var(--terra)",borderRadius:"50%",animation:"spin 0.8s linear infinite",marginBottom:14}} />
              <div className="empty-title">Loading Assets</div>
              <div className="empty-desc">Fetching latest inventory from the backend.</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <div className="empty-title">No assets found</div>
              <div className="empty-desc">Try adjusting your filters or search term.</div>
            </div>
          ) : (
            <div className="asset-grid fade-up">
              {filtered.map(asset => (
                <div className="asset-card" key={asset.id} onClick={()=>setSelected(asset)}>
                  <div className="asset-card-img">
                    <img src={asset.img} alt={asset.name}/>
                    <div className="asset-card-cat">{asset.cat}</div>
                    <div className="asset-card-status">
                      <span className={`badge ${asset.status==="vacant"?"badge-green":"badge-error"}`}>
                        <span className="badge-dot"/>{asset.status}
                      </span>
                    </div>
                  </div>
                  <div className="asset-card-body">
                    <div className="asset-card-name">{asset.name}</div>
                    <div className="asset-card-loc">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2" style={{marginRight:4}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {asset.loc}
                    </div>
                    <div className="asset-card-footer">
                      <div className="asset-price">₹{asset.price.toLocaleString()}<span>/day</span></div>
                      <button className="btn-primary" style={{padding:"8px 16px",fontSize:10}}
                        onClick={e=>{e.stopPropagation();setSelected(asset);}}>
                        Rent Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Asset Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={()=>setSelected(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{selected.name} — <em>Details</em></div>
              <button className="modal-close" onClick={()=>setSelected(null)}>✕</button>
            </div>
            <div className="modal-body">
              <img src={selected.img} alt={selected.name} style={{width:"100%",height:200,objectFit:"cover",borderRadius:2,marginBottom:16}}/>
              <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
                <span className="badge badge-ink">{selected.cat}</span>
                <span className={`badge ${selected.status==="vacant"?"badge-green":"badge-error"}`}>
                  <span className="badge-dot"/>{selected.status}
                </span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
                <div className="card" style={{padding:14,textAlign:"center"}}>
                  <div style={{fontSize:11,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>Daily Rent</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"var(--terra)"}}>₹{selected.price.toLocaleString()}</div>
                </div>
                <div className="card" style={{padding:14,textAlign:"center"}}>
                  <div style={{fontSize:11,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>Location</div>
                  <div style={{fontSize:13,color:"var(--ink2)",fontWeight:600}}>{selected.loc}</div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={()=>setSelected(null)}>Cancel</button>
              <button className="btn-primary" disabled={selected.status==="occupied"}>
                {selected.status==="vacant" ? "Request Rental →" : "Currently Occupied"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
