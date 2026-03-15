import { Link } from "react-router-dom";
import Sidebar from "../Sidebar";
import "../Dashboard.css";
import { useAuth } from "../../../context/useAuth";

const stats = [
  { icon: "📦", label: "Active Rentals",   num: "3",    change: "+1 this month", dir: "up",   bg: "terra",  bg2: "A" },
  { icon: "💳", label: "Total Paid",       num: "₹12,400", change: "Last 30 days", dir: "up",  bg: "forest", bg2: "P" },
  { icon: "⏳", label: "Pending Payments", num: "1",    change: "Due in 3 days",  dir: "down", bg: "warn",   bg2: "!" },
  { icon: "✅", label: "Completed",        num: "8",    change: "All time",       dir: "up",   bg: "ink",    bg2: "C" },
];

const recentRentals = [
  { id:1, asset:"2BHK Apartment", cat:"House",    start:"01 Feb 2025", end:"01 Aug 2025", rent:"₹1,500/day", status:"active"  },
  { id:2, asset:"MacBook Pro",    cat:"Tech",     start:"10 Mar 2025", end:"10 Apr 2025", rent:"₹600/day",   status:"active"  },
  { id:3, asset:"Honda City",     cat:"Vehicles", start:"15 Jan 2025", end:"15 Feb 2025", rent:"₹1,500/day", status:"expired" },
];

const activity = [
  { dot:"terra",  text:"Payment of ₹1,500 received for 2BHK Apartment", time:"2 hours ago" },
  { dot:"forest", text:"New rental agreement created for MacBook Pro",   time:"Yesterday"   },
  { dot:"ink",    text:"Honda City rental expired",                      time:"3 days ago"  },
  { dot:"terra",  text:"Profile updated successfully",                   time:"1 week ago"  },
];

export default function UserDashboard() {
  const { user } = useAuth();
  const currentUser = user || {};
  const isNewTenant = Boolean(user?.role === "tenant" && user?.isNew);
  const overviewLabel = isNewTenant ? "New Tenant" : "Overview";

  return (
    <div className="dash-layout">
      <Sidebar role={currentUser.role} user={currentUser}/>
      <div className="dash-main">

        {/* Header */}
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">User Portal</div>
            <div className="header-page-title">Good morning, <em style={{fontStyle:"italic",color:"var(--terra)"}}>{(currentUser.name || "Tenant").split(" ")[0]}</em></div>
          </div>
          <div className="header-right">
            <div className="header-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input placeholder="Search assets..."/>
            </div>
            <div className="header-icon-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span className="notif-dot"/>
            </div>
          </div>
        </header>

        <div className="dash-body">

          {/* Stats */}
          <div className="stat-grid fade-up" style={{marginBottom:32}}>
            {stats.map((s,i) => (
              <div className="stat-card" key={i}>
                <div className={`stat-card-icon ${s.bg}`}>{s.icon}</div>
                <div className="stat-card-num">{s.num}</div>
                <div className="stat-card-label">{s.label}</div>
                <div className={`stat-card-change ${s.dir}`}>
                  {s.dir === "up" ? "↑" : "↓"} {s.change}
                </div>
                <div className="stat-card-bg">{s.bg2}</div>
              </div>
            ))}
          </div>

          {/* Two-column layout */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:24}}>

            {/* Recent Rentals */}
            <div className="page-section fade-up">
              <div className="section-hdr">
                <div className="section-hdr-left">
                  <div className="section-eyebrow">{overviewLabel}</div>
                  <div className="section-title">My Active <em>Rentals</em></div>
                </div>
                <Link to="/user/rentals"><button className="btn-secondary">View All</button></Link>
              </div>
              <div className="table-wrap">
                <table className="rw-table">
                  <thead>
                    <tr>
                      <th>Asset</th><th>Category</th><th>Period</th><th>Rent</th><th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentRentals.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", color: "var(--muted)", padding: "22px" }}>
                          No rentals yet. Browse assets to create your first booking.
                        </td>
                      </tr>
                    ) : recentRentals.map(r => (
                      <tr key={r.id}>
                        <td><strong style={{fontFamily:"'Playfair Display',serif"}}>{r.asset}</strong></td>
                        <td><span className="badge badge-ink">{r.cat}</span></td>
                        <td style={{fontSize:12,color:"var(--muted)"}}>{r.start} → {r.end}</td>
                        <td style={{color:"var(--terra)",fontWeight:700}}>{r.rent}</td>
                        <td>
                          <span className={`badge ${r.status==="active"?"badge-green":"badge-ink"}`}>
                            <span className="badge-dot"/>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Activity */}
            <div className="page-section fade-up">
              <div className="section-hdr">
                <div className="section-hdr-left">
                  <div className="section-eyebrow">Latest</div>
                  <div className="section-title">Activity</div>
                </div>
              </div>
              <div className="card">
                <div className="timeline">
                  {activity.map((a,i) => (
                    <div className="timeline-item" key={i}>
                      <div className={`timeline-dot ${a.dot}`}>
                        {a.dot==="terra"?"💳":a.dot==="forest"?"📄":"🔔"}
                      </div>
                      <div>
                        <div className="timeline-text">{a.text}</div>
                        <div className="timeline-time">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="page-section fade-up">
            <div className="section-hdr">
              <div className="section-hdr-left">
                <div className="section-eyebrow">Quick</div>
                <div className="section-title">What would you like to do?</div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
              {[
                {icon:"🔍",label:"Browse Assets",   sub:"Find your next rental",   to:"/user/assets"},
                {icon:"📄",label:"View Rentals",    sub:"Check agreements",         to:"/user/rentals"},
                {icon:"💳",label:"Make Payment",    sub:"Clear pending dues",       to:"/user/payments"},
                {icon:"👤",label:"Edit Profile",    sub:"Update your details",      to:"/user/profile"},
              ].map((q,i) => (
                <Link to={q.to} key={i}>
                  <div className="card" style={{textAlign:"center",cursor:"pointer",transition:"all 0.2s"}}
                    onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor="var(--terra)";e.currentTarget.style.boxShadow="4px 4px 0 var(--cream3)"}}
                    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.borderColor="";e.currentTarget.style.boxShadow=""}}>
                    <div style={{fontSize:28,marginBottom:10}}>{q.icon}</div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"var(--ink)",marginBottom:4}}>{q.label}</div>
                    <div style={{fontSize:12,color:"var(--muted)"}}>{q.sub}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
