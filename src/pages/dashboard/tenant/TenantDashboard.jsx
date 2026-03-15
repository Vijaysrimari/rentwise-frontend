import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Outfit:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@1,600&display=swap');
:root {
  --cream:#F5EFE0;--cream2:#EDE4CE;--cream3:#E0D5BC;
  --terra:#C4622D;--terra-lt:#D97B48;--terra-pale:#F5E8DF;
  --forest:#2D5016;--forest-lt:#3D6B20;--forest-pale:#E8F0E2;
  --ink:#1C1A14;--ink2:#3A3527;--muted:#8A7F68;--muted2:#B5A98A;
  --white:#FDFAF4;--error:#B94040;--warning:#C4862D;
  --sb-w:256px;
}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Outfit',sans-serif;background:var(--cream);color:var(--ink);}
.layout{display:flex;min-height:100vh;}
.sb{width:var(--sb-w);background:linear-gradient(160deg,#1C1A14 0%,#2D2215 100%);display:flex;flex-direction:column;position:fixed;top:0;left:0;bottom:0;z-index:100;}
.sb-logo{padding:26px 24px 18px;border-bottom:1px solid rgba(245,239,224,0.07);}
.sb-logo-text{font-family:'Playfair Display',serif;font-size:22px;font-weight:900;color:var(--cream);}
.sb-logo-text span{color:var(--terra);}
.sb-role{font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--forest-lt);margin-top:3px;font-weight:600;}
.sb-nav{flex:1;padding:16px 0;overflow-y:auto;}
.sb-sec{font-size:9px;letter-spacing:3px;text-transform:uppercase;color:rgba(245,239,224,0.2);padding:14px 24px 5px;}
.sb-item{display:flex;align-items:center;gap:11px;padding:10px 24px;font-size:13px;font-weight:500;color:rgba(245,239,224,0.5);transition:all 0.2s;cursor:pointer;border-left:2px solid transparent;text-decoration:none;}
.sb-item:hover{color:var(--cream);background:rgba(245,239,224,0.04);}
.sb-item.active{color:var(--forest-lt);background:rgba(45,80,22,0.15);border-left-color:var(--forest-lt);}
.sb-badge{margin-left:auto;background:var(--error);color:var(--white);font-size:10px;font-weight:700;padding:1px 6px;border-radius:8px;}
.sb-foot{padding:18px 24px;border-top:1px solid rgba(245,239,224,0.07);}
.sb-user{display:flex;align-items:center;gap:10px;}
.sb-avatar{width:36px;height:36px;border-radius:50%;background:var(--forest);color:var(--white);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;}
.sb-name{font-size:13px;font-weight:600;color:var(--cream);}
.sb-email{font-size:11px;color:var(--muted2);}
.sb-logout{display:flex;align-items:center;gap:7px;background:none;border:none;cursor:pointer;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:rgba(245,239,224,0.3);margin-top:10px;padding:0;font-family:'Outfit',sans-serif;transition:color 0.2s;}
.sb-logout:hover{color:var(--terra);}
.main{margin-left:var(--sb-w);flex:1;display:flex;flex-direction:column;}
.hdr{height:64px;background:rgba(245,239,224,0.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--cream3);display:flex;align-items:center;justify-content:space-between;padding:0 36px;position:sticky;top:0;z-index:50;}
.hdr-l{display:flex;flex-direction:column;}
.hdr-eyebrow{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--forest);font-weight:600;}
.hdr-title{font-family:'Playfair Display',serif;font-size:19px;font-weight:700;color:var(--ink);}
.hdr-title em{font-style:italic;color:var(--forest);}
.hdr-r{display:flex;align-items:center;gap:12px;}
.icon-btn{width:36px;height:36px;border-radius:2px;background:var(--white);border:1.5px solid var(--cream3);display:flex;align-items:center;justify-content:center;color:var(--muted);cursor:pointer;position:relative;transition:all 0.2s;}
.icon-btn:hover{border-color:var(--forest);color:var(--forest);}
.notif-dot{position:absolute;top:6px;right:6px;width:6px;height:6px;border-radius:50%;background:var(--error);border:2px solid var(--cream);}
.body{padding:28px 36px;flex:1;}
/* HERO RENTAL CARD */
.hero-rental{background:var(--ink);border-radius:4px;padding:28px 32px;margin-bottom:24px;position:relative;overflow:hidden;}
.hero-rental::before{content:'';position:absolute;inset:0;background-image:url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=40');background-size:cover;background-position:center;opacity:0.12;}
.hero-overlay{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px;}
.hero-tag{font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--forest-lt);margin-bottom:6px;font-weight:600;}
.hero-name{font-family:'Playfair Display',serif;font-size:28px;font-weight:900;color:var(--cream);line-height:1.1;margin-bottom:6px;}
.hero-loc{font-size:13px;color:rgba(245,239,224,0.5);display:flex;align-items:center;gap:5px;}
.hero-stats{display:flex;gap:16px;flex-wrap:wrap;}
.h-stat{background:rgba(245,239,224,0.07);border:1px solid rgba(245,239,224,0.1);padding:12px 18px;border-radius:2px;text-align:center;}
.h-stat-num{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;color:var(--terra);}
.h-stat-lbl{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:rgba(245,239,224,0.4);margin-top:2px;}
/* STAT GRID */
.stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px;}
.s-card{background:var(--white);border:1.5px solid var(--cream3);padding:20px;border-radius:3px;position:relative;overflow:hidden;transition:transform 0.2s,box-shadow 0.2s;}
.s-card:hover{transform:translateY(-3px);box-shadow:4px 4px 0 var(--cream3);}
.s-icon{width:40px;height:40px;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:17px;margin-bottom:12px;}
.s-icon.t{background:var(--terra-pale);}
.s-icon.f{background:var(--forest-pale);}
.s-icon.i{background:rgba(58,53,39,0.08);}
.s-icon.w{background:rgba(196,134,45,0.1);}
.s-num{font-family:'Playfair Display',serif;font-size:30px;font-weight:900;color:var(--ink);line-height:1;}
.s-lbl{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-top:3px;}
.s-sub{font-size:11px;color:var(--muted);margin-top:5px;}
.s-bg{position:absolute;right:-6px;bottom:-6px;font-family:'Playfair Display',serif;font-size:64px;font-weight:900;color:rgba(45,80,22,0.05);pointer-events:none;line-height:1;}
/* SECTIONS */
.sec{margin-bottom:24px;}
.sec-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.sec-l{display:flex;flex-direction:column;}
.eyebrow{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--forest);font-weight:600;margin-bottom:3px;display:flex;align-items:center;gap:7px;}
.eyebrow::before{content:'';width:16px;height:1px;background:var(--forest);}
.sec-title{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;color:var(--ink);}
.sec-title em{font-style:italic;color:var(--forest);}
/* BUTTONS */
.btn-p{display:inline-flex;align-items:center;gap:7px;background:var(--forest);color:var(--white);border:none;padding:9px 20px;font-family:'Outfit',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border-radius:2px;cursor:pointer;box-shadow:3px 3px 0 var(--ink2);transition:all 0.2s;}
.btn-p:hover{background:var(--forest-lt);transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink2);}
.btn-s{display:inline-flex;align-items:center;gap:7px;background:var(--white);color:var(--ink2);border:1.5px solid var(--cream3);padding:8px 16px;font-family:'Outfit',sans-serif;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;border-radius:2px;cursor:pointer;transition:all 0.2s;}
.btn-s:hover{border-color:var(--forest);color:var(--forest);}
.btn-t{display:inline-flex;align-items:center;gap:7px;background:var(--terra);color:var(--white);border:none;padding:9px 20px;font-family:'Outfit',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border-radius:2px;cursor:pointer;box-shadow:3px 3px 0 var(--ink2);transition:all 0.2s;}
.btn-t:hover{background:var(--terra-lt);transform:translate(-1px,-1px);}
/* TABLE */
.t-wrap{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;overflow:hidden;}
table{width:100%;border-collapse:collapse;}
thead{background:var(--cream2);}
th{padding:10px 14px;text-align:left;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);border-bottom:1.5px solid var(--cream3);}
td{padding:13px 14px;font-size:13px;color:var(--ink2);border-bottom:1px solid var(--cream3);vertical-align:middle;}
tbody tr:last-child td{border-bottom:none;}
tbody tr:hover{background:rgba(245,239,224,0.5);}
/* BADGE */
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:2px;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;}
.bg-g{background:var(--forest-pale);color:var(--forest);}
.bg-t{background:var(--terra-pale);color:var(--terra);}
.bg-i{background:rgba(58,53,39,0.08);color:var(--ink2);}
.bg-w{background:rgba(196,134,45,0.12);color:var(--warning);}
.bg-e{background:rgba(185,64,64,0.1);color:var(--error);}
.bdot{width:5px;height:5px;border-radius:50%;background:currentColor;}
/* CARD */
.card{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;padding:20px;}
/* PAYMENT CARD */
.pay-upcoming{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}
.pay-due-date{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:3px;}
.pay-amount{font-family:'Playfair Display',serif;font-size:32px;font-weight:900;color:var(--terra);}
.pay-days{font-size:12px;padding:4px 10px;border-radius:2px;font-weight:600;}
/* SUPPORT */
.req-card{background:var(--white);border:1.5px solid var(--cream3);border-radius:3px;padding:14px 16px;margin-bottom:10px;display:flex;align-items:center;gap:12px;transition:border-color 0.2s;}
.req-card:hover{border-color:var(--muted2);}
.req-icon{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;}
.req-title{font-size:13px;font-weight:600;color:var(--ink2);}
.req-meta{font-size:11px;color:var(--muted);margin-top:2px;}
/* MODAL */
.m-ov{position:fixed;inset:0;background:rgba(28,26,20,0.5);backdrop-filter:blur(4px);z-index:200;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;}
.modal{background:var(--cream);border:1.5px solid var(--cream3);border-radius:3px;width:90%;max-width:480px;box-shadow:10px 10px 0 rgba(28,26,20,0.12);animation:slideUp 0.25s ease;}
.m-hdr{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--cream3);}
.m-title{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:var(--ink);}
.m-title em{font-style:italic;color:var(--forest);}
.m-close{background:none;border:none;cursor:pointer;color:var(--muted);font-size:18px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:2px;transition:all 0.2s;}
.m-close:hover{background:var(--cream3);}
.m-body{padding:20px;}
.m-foot{display:flex;gap:10px;justify-content:flex-end;padding:14px 20px;border-top:1px solid var(--cream3);}
.f-grp{display:flex;flex-direction:column;gap:5px;margin-bottom:14px;}
.f-lbl{font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);}
.f-inp{background:var(--white);border:1.5px solid var(--cream3);padding:10px 13px;border-radius:2px;font-family:'Outfit',sans-serif;font-size:13px;color:var(--ink);outline:none;transition:border-color 0.2s;width:100%;}
.f-inp:focus{border-color:var(--forest);}
.f-inp::placeholder{color:var(--muted2);}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
.fu{animation:slideUp 0.4s ease both;}
`;


const tenantNav = [
  { label:"My Home",      icon:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",                           to:"/tenant/dashboard" },
  { label:"My Rental",    icon:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",               to:"/tenant/rental"    },
  { label:"Payments",     icon:"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",                to:"/tenant/payments", badge:1 },
  { label:"Browse More",  icon:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z", to:"/tenant/browse" },
  { label:"Support",      icon:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",            to:"/tenant/support"   },
  { label:"Profile",      icon:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2",                                 to:"/tenant/profile"   },
];

const requests = [
  { icon:"🔧", title:"Plumbing issue — bathroom leak",     date:"28 Mar 2025", status:"in-progress" },
  { icon:"💡", title:"Electricity tripping in kitchen",   date:"15 Mar 2025", status:"resolved"    },
  { icon:"🚪", title:"Main door lock needs replacement",  date:"02 Mar 2025", status:"resolved"    },
];

function TenantSidebar({ user }) {
  const navigate = useNavigate();
  const ini = (user.name || "Tenant").split(" ").map(n=>n[0]).join("").slice(0,2);
  return (
    <aside className="sb">
      <div className="sb-logo">
        <div className="sb-logo-text">Rent<span>Wise</span>.</div>
        <div className="sb-role">Tenant Portal</div>
      </div>
      <nav className="sb-nav">
        <div className="sb-sec">Navigation</div>
        {tenantNav.map(item=>(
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
            <div className="sb-name">{user.name || "Tenant"}</div>
            <div className="sb-email">{user.email || "tenant@rentwise.com"}</div>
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

export default function TenantDashboard() {
  const { user } = useAuth();
  const currentUser = user || {};
  const [tenantRentals, setTenantRentals] = useState([]);
  const [isLoadingRentals, setIsLoadingRentals] = useState(true);
  const [showPayModal, setShowPayModal] = useState(false);
  const [showReqModal, setShowReqModal] = useState(false);
  const [reqForm, setReqForm] = useState({ title:"", desc:"", priority:"medium" });
  const [requests2, setRequests2] = useState(requests);

  useEffect(() => {
    const fetchRentals = async () => {
      if (!currentUser?.id && !currentUser?._id) {
        setTenantRentals([]);
        setIsLoadingRentals(false);
        return;
      }

      try {
        setIsLoadingRentals(true);
        const tenantId = currentUser.id || currentUser._id;
        const response = await api.get("/rentals", {
          params: { tenant: tenantId },
        });
        setTenantRentals(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Failed to fetch tenant rentals", error);
        setTenantRentals([]);
      } finally {
        setIsLoadingRentals(false);
      }
    };

    fetchRentals();
  }, [currentUser?.id, currentUser?._id]);

  const activeRental = tenantRentals.find((r) => r.status === "active") || tenantRentals[0] || null;
  const paidRentalsCount = tenantRentals.filter((r) => r.status === "active").length;
  const totalPaid = tenantRentals
    .filter((r) => r.status === "active")
    .reduce((sum, rental) => sum + Number(rental.rentAmount || 0), 0);
  const daysLeft = activeRental?.endDate
    ? Math.max(0, Math.ceil((new Date(activeRental.endDate) - new Date()) / (1000 * 60 * 60 * 24)))
    : 8;
  const daysTotal = 30;
  const progressPct = Math.round(((daysTotal - daysLeft) / daysTotal) * 100);
  const paymentsPreview = tenantRentals.slice(0, 5).map((rental, index) => ({
    id: rental._id || `R-${index + 1}`,
    date: rental.startDate ? new Date(rental.startDate).toLocaleDateString() : "-",
    amount: Number(rental.rentAmount || 0),
    method: "-",
    status: rental.status === "active" ? "paid" : "pending",
  }));

  const handleRequest = () => {
    setRequests2([{icon:"🔔",title:reqForm.title,date:"Today",status:"open"},...requests2]);
    setShowReqModal(false); setReqForm({title:"",desc:"",priority:"medium"});
  };

  return (
    <>
      <style>{css}</style>
      <div className="layout">
        <TenantSidebar user={currentUser} />
        <div className="main">

          <header className="hdr">
            <div className="hdr-l">
              <div className="hdr-eyebrow">Tenant Portal</div>
              <div className="hdr-title">Hello, <em>{(currentUser.name || "Tenant").split(" ")[0]}</em> 👋</div>
            </div>
            <div className="hdr-r">
              <button className="btn-t" onClick={()=>setShowPayModal(true)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                Pay Rent
              </button>
              <button className="btn-s" onClick={()=>setShowReqModal(true)}>+ Request</button>
              <div className="icon-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span className="notif-dot"/>
              </div>
            </div>
          </header>

          <div className="body">

            {isLoadingRentals && (
              <div className="card fu" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,padding:"24px",marginBottom:18}}>
                <div style={{width:22,height:22,border:"2px solid var(--cream3)",borderTopColor:"var(--forest)",borderRadius:"50%",animation:"spin 0.8s linear infinite"}} />
                <span style={{fontSize:13,color:"var(--muted)"}}>Loading rental info...</span>
              </div>
            )}

            {/* Current Rental Hero */}
            <div className="hero-rental fu" style={{marginBottom:22}}>
              <div className="hero-overlay">
                <div>
                  <div className="hero-tag">📍 Currently Renting</div>
                  <div className="hero-name">{activeRental?.assetName || "No Active Rental"}</div>
                  <div className="hero-loc">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(245,239,224,0.5)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {activeRental ? "Current leased unit" : "No location available"}
                  </div>
                  <div style={{marginTop:10,display:"flex",alignItems:"center",gap:8}}>
                    <span className="badge bg-g"><span className="bdot"/>{activeRental ? "Active Rental" : "No Rental"}</span>
                    <span style={{fontSize:11,color:"rgba(245,239,224,0.4)"}}>
                      Agreement: {activeRental?._id ? String(activeRental._id).slice(-6) : "-"} · Tenant: {activeRental?.tenantName || currentUser.name || "-"}
                    </span>
                  </div>
                </div>
                <div className="hero-stats">
                  <div className="h-stat">
                    <div className="h-stat-num">₹{Number(activeRental?.rentAmount || 0).toLocaleString()}</div>
                    <div className="h-stat-lbl">Per Day</div>
                  </div>
                  <div className="h-stat">
                    <div className="h-stat-num">{activeRental?.endDate ? new Date(activeRental.endDate).toLocaleDateString() : "-"}</div>
                    <div className="h-stat-lbl">Lease Ends</div>
                  </div>
                  <div className="h-stat">
                    <div className="h-stat-num">{daysLeft}</div>
                    <div className="h-stat-lbl">Days to Pay</div>
                  </div>
                  <div className="h-stat">
                    <div className="h-stat-num">₹30K</div>
                    <div className="h-stat-lbl">Deposit</div>
                  </div>
                </div>
              </div>
              {/* Days progress bar */}
              <div style={{marginTop:16,position:"relative",zIndex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"rgba(245,239,224,0.4)",marginBottom:6}}>
                  <span>Billing cycle progress</span>
                  <span>{daysTotal - daysLeft} / {daysTotal} days</span>
                </div>
                <div style={{height:4,background:"rgba(245,239,224,0.1)",borderRadius:2}}>
                  <div style={{height:"100%",width:`${progressPct}%`,background:"var(--terra)",borderRadius:2,transition:"width 1s ease"}}/>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="stat-grid fu">
              {[
                {icon:"💳",lbl:"Total Paid",    num:`₹${totalPaid.toLocaleString()}`, bg:"f", sub:`${paidRentalsCount} active rentals`},
                {icon:"⏳",lbl:"Due in",         num:`${daysLeft}d`,   bg:"w", sub:"Next due Apr 1"},
                {icon:"📄",lbl:"Agreement",     num:activeRental ? "Active" : "None",   bg:"t", sub:activeRental?.startDate ? `${new Date(activeRental.startDate).toLocaleDateString()} start` : "No agreement"},
                {icon:"🏠",lbl:"Rentals",        num:String(tenantRentals.length),      bg:"i", sub:"Fetched from backend"},
              ].map((s,i)=>(
                <div className="s-card" key={i}>
                  <div className={`s-icon ${s.bg}`}>{s.icon}</div>
                  <div className="s-num">{s.num}</div>
                  <div className="s-lbl">{s.lbl}</div>
                  <div className="s-sub">{s.sub}</div>
                  <div className="s-bg">{String(s.num).charAt(0)}</div>
                </div>
              ))}
            </div>

            {/* Two column */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 320px",gap:20,marginBottom:22}}>

              {/* Payment History */}
              <div className="sec fu">
                <div className="sec-hdr">
                  <div className="sec-l">
                    <div className="eyebrow">Finance</div>
                    <div className="sec-title">Payment <em>History</em></div>
                  </div>
                  <button className="btn-p" onClick={()=>setShowPayModal(true)}>Pay Now →</button>
                </div>
                <div className="t-wrap">
                  <table>
                    <thead><tr><th>ID</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
                    <tbody>
                      {paymentsPreview.length === 0 && !isLoadingRentals ? (
                        <tr>
                          <td colSpan="5" style={{textAlign:"center",color:"var(--muted)",padding:"16px"}}>No rental records found.</td>
                        </tr>
                      ) : (
                        paymentsPreview.map(p=>(
                        <tr key={p.id}>
                          <td style={{fontFamily:"monospace",fontSize:11,color:"var(--muted)"}}>{p.id}</td>
                          <td style={{fontSize:12}}>{p.date}</td>
                          <td style={{color:"var(--terra)",fontWeight:700}}>₹{p.amount.toLocaleString()}</td>
                          <td>{p.method?<span className="badge bg-i">{p.method}</span>:<span style={{color:"var(--muted2)",fontSize:12}}>—</span>}</td>
                          <td>
                            <span className={`badge ${p.status==="paid"?"bg-g":p.status==="pending"?"bg-w":"bg-e"}`}>
                              <span className="bdot"/>{p.status}
                            </span>
                          </td>
                        </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Upcoming payment */}
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                <div className="pay-upcoming fu" style={{flexDirection:"column",alignItems:"flex-start"}}>
                  <div className="pay-due-date">Next Payment Due</div>
                  <div className="pay-amount">₹1,500</div>
                  <div style={{fontSize:12,color:"var(--muted)",marginBottom:12}}>Due: 01 April 2025</div>
                  <div style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"10px 14px",background:"rgba(196,134,45,0.1)",border:"1.5px solid rgba(196,134,45,0.2)",borderRadius:2}}>
                    <span style={{fontSize:16}}>⚠️</span>
                    <span style={{fontSize:12,color:"var(--warning)",fontWeight:600}}>Due in {daysLeft} days</span>
                  </div>
                  <button className="btn-p" style={{marginTop:12,width:"100%",justifyContent:"center"}} onClick={()=>setShowPayModal(true)}>
                    Pay Now →
                  </button>
                </div>

                {/* Rental doc */}
                <div className="card fu">
                  <div style={{fontSize:11,color:"var(--muted)",letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>Documents</div>
                  {[{icon:"📄",name:"Rental Agreement.pdf",size:"245 KB"},{icon:"🧾",name:"Deposit Receipt.pdf",size:"88 KB"}].map(d=>(
                    <div key={d.name} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:"1px solid var(--cream3)"}}>
                      <span style={{fontSize:18}}>{d.icon}</span>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12,fontWeight:600,color:"var(--ink2)"}}>{d.name}</div>
                        <div style={{fontSize:11,color:"var(--muted)"}}>{d.size}</div>
                      </div>
                      <div style={{width:28,height:28,background:"var(--cream2)",border:"1px solid var(--cream3)",borderRadius:2,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Support Requests */}
            <div className="sec fu">
              <div className="sec-hdr">
                <div className="sec-l">
                  <div className="eyebrow">Support</div>
                  <div className="sec-title">My <em>Requests</em></div>
                </div>
                <button className="btn-s" onClick={()=>setShowReqModal(true)}>+ New Request</button>
              </div>
              {requests2.map((r,i)=>(
                <div className="req-card" key={i}>
                  <div className="req-icon" style={{background:r.status==="resolved"?"var(--forest-pale)":r.status==="in-progress"?"var(--terra-pale)":"rgba(58,53,39,0.08)"}}>
                    {r.icon}
                  </div>
                  <div style={{flex:1}}>
                    <div className="req-title">{r.title}</div>
                    <div className="req-meta">{r.date}</div>
                  </div>
                  <span className={`badge ${r.status==="resolved"?"bg-g":r.status==="in-progress"?"bg-t":r.status==="open"?"bg-w":"bg-i"}`}>
                    <span className="bdot"/>{r.status}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Pay Rent Modal */}
      {showPayModal && (
        <div className="m-ov" onClick={()=>setShowPayModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="m-hdr">
              <div className="m-title">Pay <em>Rent</em></div>
              <button className="m-close" onClick={()=>setShowPayModal(false)}>✕</button>
            </div>
            <div className="m-body">
              <div style={{background:"var(--forest-pale)",border:"1.5px solid var(--forest)",padding:"14px 16px",borderRadius:2,marginBottom:16,display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:20}}>🏠</span>
                <div>
                  <div style={{fontWeight:700,color:"var(--ink)"}}>2BHK Apartment</div>
                  <div style={{fontSize:12,color:"var(--muted)"}}>Due: 01 April 2025</div>
                </div>
                <div style={{marginLeft:"auto",fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"var(--terra)"}}>₹1,500</div>
              </div>
              <div className="f-grp">
                <label className="f-lbl">Payment Method</label>
                <select className="f-inp"><option>UPI</option><option>Credit/Debit Card</option><option>Net Banking</option><option>Cash</option></select>
              </div>
              <div className="f-grp">
                <label className="f-lbl">UPI ID / Transaction Note</label>
                <input className="f-inp" placeholder="e.g. arun@upi or note"/>
              </div>
            </div>
            <div className="m-foot">
              <button className="btn-s" onClick={()=>setShowPayModal(false)}>Cancel</button>
              <button className="btn-p" onClick={()=>setShowPayModal(false)}>Confirm Payment →</button>
            </div>
          </div>
        </div>
      )}

      {/* Support Request Modal */}
      {showReqModal && (
        <div className="m-ov" onClick={()=>setShowReqModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="m-hdr">
              <div className="m-title">New <em>Request</em></div>
              <button className="m-close" onClick={()=>setShowReqModal(false)}>✕</button>
            </div>
            <div className="m-body">
              <div className="f-grp">
                <label className="f-lbl">Issue Title</label>
                <input className="f-inp" placeholder="Brief description" value={reqForm.title} onChange={e=>setReqForm({...reqForm,title:e.target.value})}/>
              </div>
              <div className="f-grp">
                <label className="f-lbl">Details</label>
                <textarea className="f-inp" placeholder="Describe the issue..." rows={3} value={reqForm.desc} onChange={e=>setReqForm({...reqForm,desc:e.target.value})} style={{resize:"vertical"}}/>
              </div>
              <div className="f-grp">
                <label className="f-lbl">Priority</label>
                <select className="f-inp" value={reqForm.priority} onChange={e=>setReqForm({...reqForm,priority:e.target.value})}>
                  <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                </select>
              </div>
            </div>
            <div className="m-foot">
              <button className="btn-s" onClick={()=>setShowReqModal(false)}>Cancel</button>
              <button className="btn-p" onClick={handleRequest}>Submit Request →</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
