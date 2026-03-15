import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";

// ─── CSS injected inline for portability ───
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Outfit:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@1,600&display=swap');
:root {
  --cream:#F5EFE0;--cream2:#EDE4CE;--cream3:#E0D5BC;
  --terra:#C4622D;--terra-lt:#D97B48;--terra-pale:#F5E8DF;
  --forest:#2D5016;--forest-lt:#3D6B20;--forest-pale:#E8F0E2;
  --ink:#1C1A14;--ink2:#3A3527;--muted:#8A7F68;--muted2:#B5A98A;
  --white:#FDFAF4;--error:#B94040;--warning:#C4862D;
  --sidebar-w:256px;
}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Outfit',sans-serif;background:var(--cream);color:var(--ink);}
.layout{display:flex;min-height:100vh;}

/* SIDEBAR */
.sb{width:var(--sidebar-w);background:var(--ink);display:flex;flex-direction:column;position:fixed;top:0;left:0;bottom:0;z-index:100;}
.sb-logo{padding:26px 24px 18px;border-bottom:1px solid rgba(245,239,224,0.07);}
.sb-logo-text{font-family:'Playfair Display',serif;font-size:22px;font-weight:900;color:var(--cream);}
.sb-logo-text span{color:var(--terra);}
.sb-role{font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--terra);margin-top:3px;font-weight:600;}
.sb-nav{flex:1;padding:16px 0;overflow-y:auto;}
.sb-sec{font-size:9px;letter-spacing:3px;text-transform:uppercase;color:rgba(245,239,224,0.2);padding:14px 24px 5px;}
.sb-item{display:flex;align-items:center;gap:11px;padding:10px 24px;font-size:13px;font-weight:500;color:rgba(245,239,224,0.5);transition:all 0.2s;cursor:pointer;border-left:2px solid transparent;text-decoration:none;}
.sb-item:hover{color:var(--cream);background:rgba(245,239,224,0.05);}
.sb-item.active{color:var(--terra);background:rgba(196,98,45,0.1);border-left-color:var(--terra);}
.sb-badge{margin-left:auto;background:var(--terra);color:var(--white);font-size:10px;font-weight:700;padding:1px 6px;border-radius:8px;}
.sb-foot{padding:18px 24px;border-top:1px solid rgba(245,239,224,0.07);}
.sb-user{display:flex;align-items:center;gap:10px;}
.sb-avatar{width:36px;height:36px;border-radius:50%;background:var(--terra);color:var(--white);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;}
.sb-name{font-size:13px;font-weight:600;color:var(--cream);}
.sb-email{font-size:11px;color:var(--muted2);}
.sb-logout{display:flex;align-items:center;gap:7px;background:none;border:none;cursor:pointer;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:rgba(245,239,224,0.3);margin-top:10px;padding:0;font-family:'Outfit',sans-serif;transition:color 0.2s;}
.sb-logout:hover{color:var(--terra);}

/* MAIN */
.main{margin-left:var(--sidebar-w);flex:1;display:flex;flex-direction:column;}
.hdr{height:64px;background:rgba(245,239,224,0.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--cream3);display:flex;align-items:center;justify-content:space-between;padding:0 36px;position:sticky;top:0;z-index:50;}
.hdr-l{display:flex;flex-direction:column;}
.hdr-eyebrow{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--terra);font-weight:600;}
.hdr-title{font-family:'Playfair Display',serif;font-size:19px;font-weight:700;color:var(--ink);line-height:1.1;}
.hdr-title em{font-style:italic;color:var(--terra);}
.hdr-r{display:flex;align-items:center;gap:12px;}
.hdr-search{display:flex;align-items:center;gap:8px;background:var(--white);border:1.5px solid var(--cream3);padding:7px 13px;border-radius:2px;transition:border-color 0.2s;}
.hdr-search:focus-within{border-color:var(--terra);}
.hdr-search input{border:none;background:none;outline:none;font-family:'Outfit',sans-serif;font-size:13px;color:var(--ink);width:160px;}
.hdr-search input::placeholder{color:var(--muted2);}
.icon-btn{width:36px;height:36px;border-radius:2px;background:var(--white);border:1.5px solid var(--cream3);display:flex;align-items:center;justify-content:center;color:var(--muted);cursor:pointer;position:relative;transition:all 0.2s;}
.icon-btn:hover{border-color:var(--terra);color:var(--terra);}
.notif-dot{position:absolute;top:6px;right:6px;width:6px;height:6px;border-radius:50%;background:var(--terra);border:2px solid var(--cream);}

/* BODY */
.body{padding:28px 36px;flex:1;}

/* STAT GRID */
.stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:28px;}
.s-card{background:var(--white);border:1.5px solid var(--cream3);padding:22px;border-radius:3px;position:relative;overflow:hidden;transition:transform 0.2s,box-shadow 0.2s;}
.s-card:hover{transform:translateY(-3px);box-shadow:5px 5px 0 var(--cream3);}
.s-icon{width:42px;height:42px;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:18px;margin-bottom:14px;}
.s-icon.t{background:var(--terra-pale);}
.s-icon.f{background:var(--forest-pale);}
.s-icon.i{background:rgba(58,53,39,0.08);}
.s-icon.w{background:rgba(196,134,45,0.1);}
.s-num{font-family:'Playfair Display',serif;font-size:34px;font-weight:900;color:var(--ink);line-height:1;}
.s-lbl{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-top:3px;}
.s-chg{font-size:11px;margin-top:7px;font-weight:600;}
.s-chg.up{color:var(--forest);}
.s-chg.dn{color:var(--error);}
.s-bg{position:absolute;right:-8px;bottom:-8px;font-family:'Playfair Display',serif;font-size:72px;font-weight:900;color:rgba(196,98,45,0.04);pointer-events:none;line-height:1;}

/* SECTIONS */
.sec{margin-bottom:28px;}
.sec-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
.sec-l{display:flex;flex-direction:column;}
.eyebrow{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--terra);font-weight:600;margin-bottom:3px;display:flex;align-items:center;gap:7px;}
.eyebrow::before{content:'';width:18px;height:1px;background:var(--terra);}
.sec-title{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;color:var(--ink);}
.sec-title em{font-style:italic;color:var(--terra);}

/* BUTTONS */
.btn-p{display:inline-flex;align-items:center;gap:7px;background:var(--terra);color:var(--white);border:none;padding:9px 20px;font-family:'Outfit',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border-radius:2px;cursor:pointer;box-shadow:3px 3px 0 var(--ink2);transition:all 0.2s;}
.btn-p:hover{background:var(--terra-lt);transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink2);}
.btn-s{display:inline-flex;align-items:center;gap:7px;background:var(--white);color:var(--ink2);border:1.5px solid var(--cream3);padding:8px 18px;font-family:'Outfit',sans-serif;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;border-radius:2px;cursor:pointer;transition:all 0.2s;}
.btn-s:hover{border-color:var(--terra);color:var(--terra);}
.i-btn{width:30px;height:30px;border-radius:2px;display:flex;align-items:center;justify-content:center;background:var(--cream2);border:1px solid var(--cream3);cursor:pointer;color:var(--muted);transition:all 0.2s;}
.i-btn:hover{background:var(--terra-pale);color:var(--terra);border-color:var(--terra);}
.i-btn.d:hover{background:rgba(185,64,64,0.1);color:var(--error);border-color:rgba(185,64,64,0.3);}

/* TABLE */
.t-wrap{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;overflow:hidden;}
table{width:100%;border-collapse:collapse;}
thead{background:var(--cream2);}
th{padding:11px 14px;text-align:left;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);border-bottom:1.5px solid var(--cream3);}
td{padding:13px 14px;font-size:13px;color:var(--ink2);border-bottom:1px solid var(--cream3);vertical-align:middle;}
tbody tr:last-child td{border-bottom:none;}
tbody tr:hover{background:rgba(245,239,224,0.5);}
.acts{display:flex;gap:5px;}

/* BADGE */
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:2px;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;}
.bg-g{background:var(--forest-pale);color:var(--forest);}
.bg-t{background:var(--terra-pale);color:var(--terra);}
.bg-i{background:rgba(58,53,39,0.08);color:var(--ink2);}
.bg-w{background:rgba(196,134,45,0.12);color:var(--warning);}
.bg-e{background:rgba(185,64,64,0.1);color:var(--error);}
.bdot{width:5px;height:5px;border-radius:50%;background:currentColor;}

/* CARD */
.card{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;padding:22px;}

/* CHART */
.chart-wrap{display:flex;align-items:flex-end;gap:6px;height:120px;}
.c-col{display:flex;flex-direction:column;align-items:center;gap:4px;flex:1;}
.c-bar{width:100%;background:var(--terra-pale);border-top:3px solid var(--terra);border-radius:2px 2px 0 0;min-height:4px;transition:height 0.5s ease;}
.c-bar.gr{background:var(--forest-pale);border-top-color:var(--forest);}
.c-lbl{font-size:10px;color:var(--muted);}

/* MODAL */
.m-ov{position:fixed;inset:0;background:rgba(28,26,20,0.5);backdrop-filter:blur(4px);z-index:200;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;}
.modal{background:var(--cream);border:1.5px solid var(--cream3);border-radius:3px;width:90%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:10px 10px 0 rgba(28,26,20,0.12);animation:slideUp 0.25s ease;}
.m-hdr{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid var(--cream3);}
.m-title{font-family:'Playfair Display',serif;font-size:19px;font-weight:700;color:var(--ink);}
.m-title em{font-style:italic;color:var(--terra);}
.m-close{background:none;border:none;cursor:pointer;color:var(--muted);font-size:18px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:2px;transition:all 0.2s;}
.m-close:hover{background:var(--cream3);color:var(--ink);}
.m-body{padding:22px;}
.m-foot{display:flex;gap:10px;justify-content:flex-end;padding:14px 22px;border-top:1px solid var(--cream3);}

/* FORM */
.f-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
.f-grp{display:flex;flex-direction:column;gap:5px;}
.f-grp.full{grid-column:span 2;}
.f-lbl{font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);}
.f-inp{background:var(--white);border:1.5px solid var(--cream3);padding:10px 13px;border-radius:2px;font-family:'Outfit',sans-serif;font-size:13px;color:var(--ink);outline:none;transition:border-color 0.2s;}
.f-inp:focus{border-color:var(--terra);}
.f-inp::placeholder{color:var(--muted2);}

/* TIMELINE */
.tl{display:flex;flex-direction:column;gap:0;}
.tl-item{display:flex;gap:14px;padding-bottom:18px;position:relative;}
.tl-item:not(:last-child)::before{content:'';position:absolute;left:13px;top:28px;bottom:0;width:1px;background:var(--cream3);}
.tl-dot{width:28px;height:28px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11px;}
.tl-dot.t{background:var(--terra-pale);color:var(--terra);}
.tl-dot.f{background:var(--forest-pale);color:var(--forest);}
.tl-dot.i{background:var(--cream3);color:var(--ink2);}
.tl-txt{font-size:13px;color:var(--ink2);line-height:1.5;}
.tl-time{font-size:11px;color:var(--muted);margin-top:2px;}

/* ASSET MINI CARD */
.a-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
.a-card{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;overflow:hidden;transition:transform 0.2s,box-shadow 0.2s,border-color 0.2s;cursor:pointer;}
.a-card:hover{transform:translateY(-3px);box-shadow:5px 5px 0 var(--cream3);border-color:var(--muted2);}
.a-img{height:140px;overflow:hidden;background:var(--cream2);position:relative;}
.a-img img{width:100%;height:100%;object-fit:cover;transition:transform 0.4s ease;}
.a-card:hover .a-img img{transform:scale(1.05);}
.a-cat{position:absolute;top:8px;left:8px;background:rgba(28,26,20,0.7);color:var(--cream);font-size:9px;letter-spacing:1.5px;text-transform:uppercase;padding:3px 8px;border-radius:1px;font-weight:600;}
.a-st{position:absolute;top:8px;right:8px;}
.a-body{padding:14px;}
.a-name{font-family:'Playfair Display',serif;font-size:14px;font-weight:700;color:var(--ink);margin-bottom:6px;}
.a-price{color:var(--terra);font-weight:700;font-size:15px;font-family:'Playfair Display',serif;}
.a-price span{font-family:'Outfit',sans-serif;font-size:11px;color:var(--muted);}

/* PROGRESS */
.prog-item{display:flex;align-items:center;gap:12px;margin-bottom:12px;}
.prog-label{font-size:12px;font-weight:600;color:var(--ink2);min-width:100px;}
.prog-bar{flex:1;height:6px;background:var(--cream3);border-radius:3px;}
.prog-fill{height:100%;border-radius:3px;transition:width 0.8s ease;}
.prog-val{font-size:12px;color:var(--muted);min-width:36px;text-align:right;}

@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
.fu{animation:slideUp 0.4s ease both;}
`;

const activity = [
  { dot:"f", icon:"💰", text:"₹1,500 payment received from Arun Selvam",      time:"2 hours ago"  },
  { dot:"t", icon:"👤", text:"New rental agreement created for Priya Sharma",  time:"Yesterday"    },
  { dot:"i", icon:"🔧", text:"Split AC marked under maintenance",              time:"2 days ago"   },
  { dot:"f", icon:"💰", text:"₹1,500 payment received from Priya Sharma",      time:"3 days ago"   },
];

const months = ["Nov","Dec","Jan","Feb","Mar","Apr"];
const rev     = [32,45,38,55,48,62];
const ownerNav = [
  { label:"Dashboard",   icon:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",                            to:"/owner/dashboard" },
  { label:"My Assets",   icon:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z", to:"/owner/assets" },
  { label:"Tenants",     icon:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",                                   to:"/owner/tenants" },
  { label:"Rentals",     icon:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",                  to:"/owner/rentals", badge:1 },
  { label:"Payments",    icon:"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",                   to:"/owner/payments" },
  { label:"Analytics",   icon:"M18 20V10M12 20V4M6 20v-6",                                                     to:"/owner/analytics" },
];

function OwnerSidebar({ user }) {
  const navigate = useNavigate();
  const ini = (user.name || "Owner").split(" ").map(n=>n[0]).join("").slice(0,2);
  return (
    <aside className="sb">
      <div className="sb-logo">
        <div className="sb-logo-text">Rent<span>Wise</span>.</div>
        <div className="sb-role">Owner Portal</div>
      </div>
      <nav className="sb-nav">
        <div className="sb-sec">Main Menu</div>
        {ownerNav.map(item => (
          <NavLink key={item.to} to={item.to} className={({isActive})=>`sb-item${isActive?" active":""}`}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon}/>
            </svg>
            {item.label}
            {item.badge && <span className="sb-badge">{item.badge}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sb-foot">
        <div className="sb-user">
          <div className="sb-avatar">{ini}</div>
          <div>
            <div className="sb-name">{user.name || "Owner"}</div>
            <div className="sb-email">{user.email || "owner@rentwise.com"}</div>
          </div>
        </div>
        <button className="sb-logout" onClick={()=>navigate("/auth")}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default function OwnerDashboard() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = user || {};
  const [assets, setAssets] = useState([]);
  const [isLoadingAssets, setIsLoadingAssets] = useState(true);
  const [isLoadingOwnerData, setIsLoadingOwnerData] = useState(true);
  const [dashData, setDashData] = useState({ recentRentals: [], recentPayments: [] });
  const [tenants, setTenants] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [payments, setPayments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name:"", cat:"House", price:"", status:"vacant" });
  const cats = ["House","Furniture","Tools","Vehicles","Tech Asset","Electronics"];

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setIsLoadingAssets(true);
        const response = await api.get('/assets', {
          params: { limit: 50 },
        });

        const assetList = Array.isArray(response.data?.assets)
          ? response.data.assets
          : Array.isArray(response.data)
            ? response.data
            : [];

        const normalizedAssets = assetList.map((asset) => ({
          id: asset._id || asset.id,
          name: asset.title || asset.name || 'Untitled Asset',
          cat: asset.category || "Asset",
          price: Number(asset.rentAmount || 0),
          status: asset.status || "vacant",
          tenant: asset.currentTenant?.name || "—",
          income: asset.status === "occupied" ? Number(asset.rentAmount || 0) * 30 : 0,
          img: asset.images?.[0] || asset.imageUrl || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&auto=format&fit=crop",
        }));

        setAssets(normalizedAssets);
      } catch (error) {
        console.error("Failed to fetch owner assets", error);
        setAssets([]);
      } finally {
        setIsLoadingAssets(false);
      }
    };

    fetchAssets();
  }, []);

  useEffect(() => {
    const fetchOwnerData = async () => {
      try {
        setIsLoadingOwnerData(true);

        const [dashboardRes, tenantsRes, requestsRes, paymentsRes] = await Promise.all([
          api.get('/dashboard/owner'),
          api.get('/tenants'),
          api.get('/rentals/pending'),
          api.get('/payments'),
        ]);

        const nextDashData = dashboardRes.data || {};
        const nextTenants = Array.isArray(tenantsRes.data) ? tenantsRes.data : [];
        const nextRequests = Array.isArray(requestsRes.data)
          ? requestsRes.data.filter((request) => request?.tenant && request?.asset)
          : [];
        const nextPayments = Array.isArray(paymentsRes.data)
          ? paymentsRes.data.filter((payment) => payment?.tenant)
          : [];

        setDashData(nextDashData);
        setTenants(nextTenants);
        setPendingRequests(nextRequests);
        setPayments(nextPayments);
      } catch (error) {
        console.error('Failed to fetch owner dashboard data', error);
        setDashData({ recentRentals: [], recentPayments: [] });
        setTenants([]);
        setPendingRequests([]);
        setPayments([]);
      } finally {
        setIsLoadingOwnerData(false);
      }
    };

    fetchOwnerData();
  }, []);

  const occupied  = assets.filter(a=>a.status==="occupied").length;
  const vacant    = assets.filter(a=>a.status==="vacant").length;
  const maintenance = assets.filter(a=>a.status==="maintenance").length;
  const totalIncome = assets.reduce((s,a)=>s+a.income,0);
  const activeView = location.pathname.split("/")[2] || "dashboard";
  const viewMeta = {
    dashboard: { eyebrow: "Owner Portal", title: "Welcome back", accent: (currentUser.name || "Owner").split(" ")[0], search: "Search assets, tenants..." },
    assets: { eyebrow: "Portfolio", title: "Manage", accent: "Assets", search: "Search assets..." },
    tenants: { eyebrow: "Relations", title: "Your", accent: "Tenants", search: "Search tenants..." },
    rentals: { eyebrow: "Operations", title: "Rental", accent: "Agreements", search: "Search rentals..." },
    payments: { eyebrow: "Finance", title: "Payment", accent: "Overview", search: "Search payments..." },
    analytics: { eyebrow: "Analytics", title: "Performance", accent: "Insights", search: "Search analytics..." },
  };
  const headerMeta = viewMeta[activeView] || viewMeta.dashboard;
  const recentRentals = (dashData.recentRentals || []).filter((rental) => rental?.tenant && rental?.asset);
  const recentPayments = (payments || []).filter((payment) => payment?.tenant);
  const tenantRows = (tenants || []).filter((tenant) => tenant?._id && tenant?.rental?.asset);
  const requestRows = (pendingRequests || []).filter((request) => request?.tenant && request?.asset);

  const handleAddAsset = () => {
    setAssets([...assets,{...form,id:`A00${assets.length+1}`,price:Number(form.price),income:0,tenant:"—",img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&auto=format&fit=crop"}]);
    setShowModal(false);
    setForm({name:"",cat:"House",price:"",status:"vacant"});
  };

  return (
    <>
      <style>{css}</style>
      <div className="layout">
        <OwnerSidebar user={currentUser} />
        <div className="main">

          {/* Header */}
          <header className="hdr">
            <div className="hdr-l">
              <div className="hdr-eyebrow">Owner Portal</div>
              <div className="hdr-eyebrow">{headerMeta.eyebrow}</div>
              <div className="hdr-title">{headerMeta.title} <em>{headerMeta.accent}</em>{activeView === "dashboard" ? " 🏠" : ""}</div>
            </div>
            <div className="hdr-r">
              <div className="hdr-search">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input placeholder={headerMeta.search}/>
              </div>
              <button className="btn-p" onClick={()=>setShowModal(true)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Asset
              </button>
              <div className="icon-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span className="notif-dot"/>
              </div>
            </div>
          </header>

          <div className="body">

            {isLoadingAssets && (
              <div className="card fu" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,padding:"26px",marginBottom:20}}>
                <div style={{width:22,height:22,border:"2px solid var(--cream3)",borderTopColor:"var(--terra)",borderRadius:"50%",animation:"spin 0.8s linear infinite"}} />
                <span style={{fontSize:13,color:"var(--muted)"}}>Loading assets...</span>
              </div>
            )}

            {isLoadingOwnerData && (
              <div className="card fu" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,padding:"22px",marginBottom:20}}>
                <div style={{width:20,height:20,border:"2px solid var(--cream3)",borderTopColor:"var(--forest)",borderRadius:"50%",animation:"spin 0.8s linear infinite"}} />
                <span style={{fontSize:13,color:"var(--muted)"}}>Loading tenants, requests, and payments...</span>
              </div>
            )}

            {(activeView === "dashboard" || activeView === "analytics") && (
            <div className="stat-grid fu">
              {[
                {icon:"🏠",lbl:"Total Assets",   num:assets.length,                bg:"t", chg:"↑ 2 added",   dir:"up"},
                {icon:"✅",lbl:"Occupied",        num:occupied,                     bg:"f", chg:`${assets.length ? Math.round((occupied/assets.length)*100) : 0}% occupancy`, dir:"up"},
                {icon:"⚪",lbl:"Vacant",          num:vacant,                       bg:"i", chg:"Ready to rent", dir:"up"},
                {icon:"💰",lbl:"Monthly Income",  num:`₹${(totalIncome/1000).toFixed(1)}K`, bg:"w", chg:"↑ 14% vs last", dir:"up"},
              ].map((s,i)=>(
                <div className="s-card" key={i}>
                  <div className={`s-icon ${s.bg}`}>{s.icon}</div>
                  <div className="s-num">{s.num}</div>
                  <div className="s-lbl">{s.lbl}</div>
                  <div className={`s-chg ${s.dir}`}>{s.chg}</div>
                  <div className="s-bg">{String(s.num).charAt(0)}</div>
                </div>
              ))}
            </div>
            )}

            {activeView === "dashboard" && (
            <div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:22,marginBottom:26}}>

              {/* Revenue chart */}
              <div className="card fu">
                <div className="sec-hdr" style={{marginBottom:20}}>
                  <div className="sec-l">
                    <div className="eyebrow">Analytics</div>
                    <div className="sec-title">Revenue <em>Overview</em></div>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <span className="badge bg-t" style={{fontSize:9}}>₹{totalIncome.toLocaleString()} total</span>
                  </div>
                </div>
                <div className="chart-wrap">
                  {months.map((m,i)=>(
                    <div className="c-col" key={m}>
                      <div className="c-bar" style={{height:`${rev[i]}%`}}/>
                      <div className="c-lbl">{m}</div>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:20,marginTop:14,paddingTop:14,borderTop:"1px solid var(--cream3)"}}>
                  {[{l:"This Month",v:"₹62,000",c:"var(--terra)"},{l:"Last Month",v:"₹48,000",c:"var(--ink2)"},{l:"Growth",v:"+29%",c:"var(--forest)"}].map(x=>(
                    <div key={x.l}>
                      <div style={{fontSize:10,letterSpacing:1,textTransform:"uppercase",color:"var(--muted)"}}>{x.l}</div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:x.c}}>{x.v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity */}
              <div className="card fu">
                <div className="sec-hdr" style={{marginBottom:18}}>
                  <div className="sec-l">
                    <div className="eyebrow">Live</div>
                    <div className="sec-title">Activity</div>
                  </div>
                </div>
                <div className="tl">
                  {activity.map((a,i)=>(
                    <div className="tl-item" key={i}>
                      <div className={`tl-dot ${a.dot}`}>{a.icon}</div>
                      <div>
                        <div className="tl-txt">{a.text}</div>
                        <div className="tl-time">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            )}

            {(activeView === "dashboard" || activeView === "assets") && (
            <div className="sec fu">
              <div className="sec-hdr">
                <div className="sec-l">
                  <div className="eyebrow">Portfolio</div>
                  <div className="sec-title">
                    {activeView === "assets" ? <>All <em>Assets</em></> : <>My <em>Assets</em></>}
                  </div>
                </div>
                {activeView === "dashboard" ? <button className="btn-s" onClick={()=>navigate("/owner/assets")}>View All →</button> : null}
              </div>
              {assets.length === 0 && !isLoadingAssets ? (
                <div className="card" style={{textAlign:"center",color:"var(--muted)",fontSize:13}}>No assets found for your account.</div>
              ) : (
                <div className="a-grid">
                  {(activeView === "assets" ? assets : assets.slice(0,6)).map(a=>(
                  <div className="a-card" key={a.id}>
                    <div className="a-img">
                      <img src={a.img} alt={a.name}/>
                      <div className="a-cat">{a.cat}</div>
                      <div className="a-st">
                        <span className={`badge ${a.status==="occupied"?"bg-t":a.status==="vacant"?"bg-g":"bg-w"}`}>
                          <span className="bdot"/>{a.status}
                        </span>
                      </div>
                    </div>
                    <div className="a-body">
                      <div className="a-name">{a.name}</div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <div className="a-price">₹{a.price.toLocaleString()}<span>/day</span></div>
                        <div style={{fontSize:11,color:"var(--muted)"}}>
                          {a.tenant !== "—" ? `👤 ${a.tenant}` : "No tenant"}
                        </div>
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
              )}
            </div>
            )}

            {activeView === "tenants" && (
            <div className="sec fu">
              <div className="sec-hdr">
                <div className="sec-l">
                  <div className="eyebrow">Relations</div>
                  <div className="sec-title">Current <em>Tenants</em></div>
                </div>
              </div>
              {tenantRows.length === 0 ? (
                <div style={{ textAlign:"center", padding:"60px 20px" }}>
                  <div style={{ fontSize:48 }}>👥</div>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:"var(--ink)", marginTop:12 }}>
                    No Active Tenants
                  </div>
                  <div style={{ fontSize:13, color:"var(--muted)", marginTop:6 }}>
                    Tenants will appear here once you approve their rental requests.
                  </div>
                </div>
              ) : (
                <div className="t-wrap">
                  <table>
                    <thead><tr><th>Tenant</th><th>Email</th><th>Asset</th><th>Location</th><th>Status</th><th>Rent / Day</th><th>Phone</th></tr></thead>
                    <tbody>
                      {tenantRows.map((tenant) => (
                        <tr key={tenant._id}>
                          <td><strong>{tenant.name}</strong></td>
                          <td>{tenant.email}</td>
                          <td>{tenant.rental?.asset?.title || '—'}</td>
                          <td>{tenant.rental?.asset?.location || '—'}</td>
                          <td>
                            <span className={`badge ${tenant.rental?.status === 'active' ? 'bg-g' : 'bg-w'}`}>
                              <span className="bdot" />{tenant.rental?.status || '—'}
                            </span>
                          </td>
                          <td style={{color:"var(--terra)",fontWeight:700}}>₹{Number(tenant.rental?.rentAmount || 0).toLocaleString()}</td>
                          <td>{tenant.phone || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            )}

            {activeView === "rentals" && (
            <div className="sec fu">
              <div className="sec-hdr">
                <div className="sec-l">
                  <div className="eyebrow">Operations</div>
                  <div className="sec-title">Pending <em>Requests</em></div>
                </div>
              </div>
              <div className="t-wrap">
                <table>
                  <thead><tr><th>Tenant</th><th>Email</th><th>Phone</th><th>Asset</th><th>Location</th><th>Category</th><th>Rent / Day</th><th>Requested</th></tr></thead>
                  <tbody>
                    {requestRows.length === 0 ? (
                      <tr><td colSpan="8" style={{textAlign:"center",color:"var(--muted)",padding:"16px"}}>No pending rental requests yet.</td></tr>
                    ) : requestRows.map((request)=>(
                      <tr key={request._id}>
                        <td><strong>{request.tenant.name}</strong></td>
                        <td>{request.tenant.email}</td>
                        <td>{request.tenant.phone || 'No phone'}</td>
                        <td>{request.asset.title}</td>
                        <td>{request.asset.location}</td>
                        <td>{request.asset.category}</td>
                        <td style={{color:"var(--terra)",fontWeight:700}}>₹{Number(request.rentAmount || 0).toLocaleString()}</td>
                        <td style={{fontSize:12}}>{new Date(request.createdAt).toLocaleDateString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            )}

            {(activeView === "dashboard" || activeView === "payments") && (
            <div className="sec fu">
              <div className="sec-hdr">
                <div className="sec-l">
                  <div className="eyebrow">Finance</div>
                  <div className="sec-title">
                    {activeView === "payments" ? <>Payment <em>Overview</em></> : <>Recent <em>Payments</em></>}
                  </div>
                </div>
              </div>
              <div className="t-wrap">
                <table>
                  <thead><tr><th>Tenant</th><th>Asset</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                  <tbody>
                    {recentPayments.length === 0 ? (
                      <tr><td colSpan="5" style={{textAlign:'center',padding:'60px 20px'}}>
                        <div style={{fontSize:48}}>💰</div>
                        <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:'var(--ink)',marginTop:12}}>No Payments Yet</div>
                        <div style={{fontSize:13,color:'var(--muted)',marginTop:6}}>Payments will appear here once tenants start paying rent.</div>
                      </td></tr>
                    ) : (
                      recentPayments.map((payment)=>(
                        <tr key={payment._id}>
                          <td><strong>{payment.tenant?.name || '—'}</strong></td>
                          <td style={{color:"var(--ink2)"}}>{payment.rental ? `₹${Number(payment.rental.rentAmount || 0).toLocaleString()} rent` : '—'}</td>
                          <td style={{fontSize:12}}>{new Date(payment.createdAt).toLocaleDateString('en-IN')}</td>
                          <td style={{color:"var(--terra)",fontWeight:700}}>₹{Number(payment.amount || 0).toLocaleString()}</td>
                          <td><span className={`badge ${payment.status==='paid'?'bg-g':'bg-e'}`}><span className="bdot"/>{payment.status}</span></td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            )}

            {activeView === 'dashboard' && (
            <div className="sec fu">
              <div className="sec-hdr">
                <div className="sec-l">
                  <div className="eyebrow">Operations</div>
                  <div className="sec-title">Recent <em>Rentals</em></div>
                </div>
              </div>
              <div className="t-wrap">
                <table>
                  <thead><tr><th>Tenant</th><th>Asset</th><th>Date</th><th>Status</th></tr></thead>
                  <tbody>
                    {recentRentals.map((rental) => (
                      <tr key={rental._id}>
                        <td>{rental.tenant.name}</td>
                        <td>{rental.asset.title}</td>
                        <td>{new Date(rental.createdAt).toLocaleDateString('en-IN')}</td>
                        <td>
                          <span className={`badge ${rental.status === 'active' ? 'bg-g' : 'bg-w'}`}>
                            <span className="bdot" />{rental.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {recentRentals.length === 0 && (
                      <tr>
                        <td colSpan={4} style={{textAlign:'center',color:'var(--muted)',padding:'24px',fontSize:13}}>
                          No rental activity yet. Approve requests to see tenants here.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            )}

            {(activeView === "dashboard" || activeView === "analytics") && (
            <div className="card fu">
              <div className="sec-hdr" style={{marginBottom:18}}>
                <div className="sec-l">
                  <div className="eyebrow">Status</div>
                  <div className="sec-title">Asset <em>Health</em></div>
                </div>
              </div>
              {[
                {lbl:"Occupied",   pct:assets.length ? Math.round((occupied/assets.length)*100) : 0, col:"var(--terra)"},
                {lbl:"Vacant",     pct:assets.length ? Math.round((vacant/assets.length)*100) : 0,   col:"var(--forest)"},
                {lbl:"Maintenance",pct:assets.length ? Math.round((maintenance/assets.length)*100) : 0, col:"var(--warning)"},
              ].map(r=>(
                <div className="prog-item" key={r.lbl}>
                  <span className="prog-label">{r.lbl}</span>
                  <div className="prog-bar"><div className="prog-fill" style={{width:`${r.pct}%`,background:r.col}}/></div>
                  <span className="prog-val">{r.pct}%</span>
                </div>
              ))}
            </div>
            )}

          </div>
        </div>
      </div>

      {/* Add Asset Modal */}
      {showModal && (
        <div className="m-ov" onClick={()=>setShowModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="m-hdr">
              <div className="m-title">Add New <em>Asset</em></div>
              <button className="m-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="m-body">
              <div className="f-grid">
                <div className="f-grp full">
                  <label className="f-lbl">Asset Name</label>
                  <input className="f-inp" placeholder="e.g. 3BHK Apartment" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                </div>
                <div className="f-grp">
                  <label className="f-lbl">Category</label>
                  <select className="f-inp" value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})}>
                    {cats.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="f-grp">
                  <label className="f-lbl">Daily Rent (₹)</label>
                  <input className="f-inp" type="number" placeholder="1500" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
                </div>
                <div className="f-grp">
                  <label className="f-lbl">Initial Status</label>
                  <select className="f-inp" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    <option value="vacant">Vacant</option>
                    <option value="maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="m-foot">
              <button className="btn-s" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-p" onClick={handleAddAsset}>Add Asset →</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
