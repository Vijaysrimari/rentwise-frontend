import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../Sidebar";
import "../Dashboard.css";

const mockAdmin = { name: "Admin User", email: "admin@rentwise.com" };

const stats = [
  { icon:"🏠", label:"Total Assets",    num:"60",    change:"↑ 4 this month", dir:"up",   bg:"terra",  bg2:"A" },
  { icon:"👥", label:"Total Tenants",   num:"38",    change:"↑ 6 this month", dir:"up",   bg:"forest", bg2:"T" },
  { icon:"📄", label:"Active Rentals",  num:"24",    change:"3 expiring soon", dir:"up",  bg:"ink",    bg2:"R" },
  { icon:"💰", label:"Monthly Revenue", num:"₹2.4L", change:"↑ 18% vs last",  dir:"up",  bg:"warn",   bg2:"₹" },
];

const months = ["Jan","Feb","Mar","Apr","May","Jun"];
const revenueData = [65,80,55,90,75,100];

const recentActivity = [
  { dot:"terra",  text:"New tenant Arun Selvam added",             time:"2 min ago"   },
  { dot:"forest", text:"Payment ₹1,500 received from Ramesh",      time:"1 hour ago"  },
  { dot:"terra",  text:"Asset 'MacBook Pro' marked as Occupied",   time:"3 hours ago" },
  { dot:"ink",    text:"Rental R009 expired — Honda City",         time:"Yesterday"   },
  { dot:"forest", text:"New asset '3BHK House' added",             time:"2 days ago"  },
];

const recentRentals = [
  { id:"R012", tenant:"Arun Selvam",   asset:"2BHK Apartment",  rent:"₹1,500/day", status:"active"  },
  { id:"R011", tenant:"Priya Sharma",  asset:"MacBook Pro",     rent:"₹600/day",   status:"active"  },
  { id:"R010", tenant:"Karthik Raja",  asset:"Honda City",      rent:"₹1,500/day", status:"expired" },
  { id:"R009", tenant:"Meena Devi",    asset:"Sofa Set",        rent:"₹300/day",   status:"active"  },
];

export default function AdminDashboard() {
  return (
    <div className="dash-layout">
      <Sidebar role="admin" user={mockAdmin}/>
      <div className="dash-main">

        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">Admin Panel</div>
            <div className="header-page-title">Admin <em style={{fontStyle:"italic",color:"var(--terra)"}}>Dashboard</em></div>
          </div>
          <div className="header-right">
            <div className="header-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input placeholder="Search anything..."/>
            </div>
            <Link to="/admin/assets">
              <button className="btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Asset
              </button>
            </Link>
            <div className="header-icon-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span className="notif-dot"/>
            </div>
          </div>
        </header>

        <div className="dash-body">

          {/* Stats */}
          <div className="stat-grid fade-up" style={{marginBottom:28}}>
            {stats.map((s,i)=>(
              <div className="stat-card" key={i}>
                <div className={`stat-card-icon ${s.bg}`}>{s.icon}</div>
                <div className="stat-card-num">{s.num}</div>
                <div className="stat-card-label">{s.label}</div>
                <div className={`stat-card-change ${s.dir}`}>{s.change}</div>
                <div className="stat-card-bg">{s.bg2}</div>
              </div>
            ))}
          </div>

          {/* Two col */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 320px",gap:24,marginBottom:24}}>

            {/* Revenue chart */}
            <div className="card fade-up">
              <div className="section-hdr" style={{marginBottom:24}}>
                <div className="section-hdr-left">
                  <div className="section-eyebrow">Analytics</div>
                  <div className="section-title">Monthly <em>Revenue</em></div>
                </div>
                <span className="badge badge-green"><span className="badge-dot"/>Live</span>
              </div>
              <div className="chart-bar-wrap">
                {months.map((m,i)=>(
                  <div className="chart-bar-col" key={m}>
                    <div className="chart-bar" style={{height:`${revenueData[i]}%`}}/>
                    <div className="chart-label">{m}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",gap:24,marginTop:16,paddingTop:16,borderTop:"1px solid var(--cream3)"}}>
                <div><div style={{fontSize:11,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase"}}>This Month</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"var(--terra)"}}>₹2,40,000</div></div>
                <div><div style={{fontSize:11,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase"}}>Last Month</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"var(--ink2)"}}>₹2,03,000</div></div>
                <div><div style={{fontSize:11,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase"}}>Growth</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"var(--forest)"}}>+18%</div></div>
              </div>
            </div>

            {/* Activity */}
            <div className="card fade-up">
              <div className="section-hdr" style={{marginBottom:20}}>
                <div className="section-hdr-left">
                  <div className="section-eyebrow">Live</div>
                  <div className="section-title">Activity</div>
                </div>
              </div>
              <div className="timeline">
                {recentActivity.map((a,i)=>(
                  <div className="timeline-item" key={i}>
                    <div className={`timeline-dot ${a.dot}`}>
                      {a.dot==="terra"?"👤":a.dot==="forest"?"💰":"📋"}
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

          {/* Category breakdown */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12,marginBottom:24}} className="fade-up">
            {[
              {icon:"🏠",cat:"House",     count:10,vacant:4},
              {icon:"🪑",cat:"Furniture", count:10,vacant:7},
              {icon:"🔧",cat:"Tools",     count:10,vacant:8},
              {icon:"🚗",cat:"Vehicles",  count:10,vacant:5},
              {icon:"💻",cat:"Tech",      count:10,vacant:6},
              {icon:"📺",cat:"Electronics",count:10,vacant:3},
            ].map(c=>(
              <div className="card" key={c.cat} style={{textAlign:"center",padding:16}}>
                <div style={{fontSize:24,marginBottom:8}}>{c.icon}</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:700,marginBottom:4}}>{c.cat}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>
                  <span style={{color:"var(--forest)",fontWeight:700}}>{c.vacant}</span>/{c.count} vacant
                </div>
                <div style={{marginTop:8,height:3,background:"var(--cream3)",borderRadius:2}}>
                  <div style={{height:"100%",width:`${(c.vacant/c.count)*100}%`,background:"var(--forest)",borderRadius:2}}/>
                </div>
              </div>
            ))}
          </div>

          {/* Recent rentals table */}
          <div className="page-section fade-up">
            <div className="section-hdr">
              <div className="section-hdr-left">
                <div className="section-eyebrow">Latest</div>
                <div className="section-title">Recent <em>Rentals</em></div>
              </div>
              <Link to="/admin/rentals"><button className="btn-secondary">View All</button></Link>
            </div>
            <div className="table-wrap">
              <table className="rw-table">
                <thead><tr><th>ID</th><th>Tenant</th><th>Asset</th><th>Daily Rent</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {recentRentals.map(r=>(
                    <tr key={r.id}>
                      <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{r.id}</td>
                      <td><strong>{r.tenant}</strong></td>
                      <td style={{color:"var(--ink2)"}}>{r.asset}</td>
                      <td style={{color:"var(--terra)",fontWeight:700}}>{r.rent}</td>
                      <td><span className={`badge ${r.status==="active"?"badge-green":"badge-error"}`}><span className="badge-dot"/>{r.status}</span></td>
                      <td>
                        <div className="td-actions">
                          <div className="btn-icon"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div>
                          <div className="btn-icon"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
