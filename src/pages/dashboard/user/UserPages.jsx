// ─────────────────────────────────────────────
// MyRentals.jsx
// ─────────────────────────────────────────────
import { useState } from "react";
import { useEffect } from "react";
import Sidebar from "../Sidebar";
import "../Dashboard.css";
import { useAuth } from "../../../context/useAuth";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export function MyRentals() {
  const { user } = useAuth();
  const currentUser = user || {};
  const [filter, setFilter] = useState("All");
  const [rentals, setRentals] = useState([]);
  const [isLoadingRentals, setIsLoadingRentals] = useState(true);

  useEffect(() => {
    const fetchRentals = async () => {
      if (!currentUser?.id && !currentUser?._id) {
        setRentals([]);
        setIsLoadingRentals(false);
        return;
      }

      try {
        setIsLoadingRentals(true);
        const tenantId = currentUser.id || currentUser._id;
        const response = await axios.get(`${API_BASE_URL}/rentals`, {
          params: { tenant: tenantId },
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

        const normalizedRentals = (Array.isArray(response.data) ? response.data : []).map((rental) => ({
          id: rental._id,
          asset: rental.assetName,
          cat: "Rental",
          start: rental.startDate ? new Date(rental.startDate).toLocaleDateString() : "-",
          end: rental.endDate ? new Date(rental.endDate).toLocaleDateString() : "-",
          rent: Number(rental.rentAmount || 0),
          deposit: Number(rental.rentAmount || 0) * 10,
          status: rental.status === "active" ? "active" : "completed",
          img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=80&auto=format&fit=crop",
        }));

        setRentals(normalizedRentals);
      } catch (error) {
        console.error("Failed to fetch rentals", error);
        setRentals([]);
      } finally {
        setIsLoadingRentals(false);
      }
    };

    fetchRentals();
  }, [currentUser?.id, currentUser?._id]);

  const filtered = filter === "All" ? rentals : rentals.filter(r => r.status === filter);

  return (
    <div className="dash-layout">
      <Sidebar role={currentUser.role} user={currentUser}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">User Portal</div>
            <div className="header-page-title">My <em style={{fontStyle:"italic",color:"var(--terra)"}}>Rentals</em></div>
          </div>
        </header>
        <div className="dash-body">

          {/* Filter tabs */}
          <div style={{display:"flex",gap:8,marginBottom:24}} className="fade-up">
            {["All","active","expired","completed"].map(f=>(
              <button key={f} onClick={()=>setFilter(f)}
                style={{
                  padding:"7px 18px",borderRadius:2,cursor:"pointer",
                  fontSize:11,fontWeight:600,letterSpacing:1.5,textTransform:"capitalize",
                  border:`1.5px solid ${filter===f?"var(--terra)":"var(--cream3)"}`,
                  background:filter===f?"var(--terra)":"var(--white)",
                  color:filter===f?"var(--white)":"var(--muted)",
                  transition:"all 0.2s"
                }}>{f==="All"?"All Rentals":f}</button>
            ))}
          </div>

          <div className="table-wrap fade-up">
            <table className="rw-table">
              <thead>
                <tr><th>Asset</th><th>Category</th><th>Start Date</th><th>End Date</th><th>Daily Rent</th><th>Deposit</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {isLoadingRentals ? (
                  <tr>
                    <td colSpan="8" style={{textAlign:"center",padding:"18px"}}>
                      <div style={{display:"inline-flex",alignItems:"center",gap:10,color:"var(--muted)"}}>
                        <div style={{width:18,height:18,border:"2px solid var(--cream3)",borderTopColor:"var(--terra)",borderRadius:"50%",animation:"spin 0.8s linear infinite"}} />
                        Loading rentals...
                      </div>
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{textAlign:"center",color:"var(--muted)",padding:"18px"}}>No rentals available.</td>
                  </tr>
                ) : (
                  filtered.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div style={{display:"flex",alignItems:"center",gap:10}}>
                        <img src={r.img} alt={r.asset} style={{width:36,height:36,objectFit:"cover",borderRadius:2}}/>
                        <div>
                          <div style={{fontFamily:"'Playfair Display',serif",fontWeight:700}}>{r.asset}</div>
                          <div style={{fontSize:11,color:"var(--muted)"}}>{r.id}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-ink">{r.cat}</span></td>
                    <td style={{fontSize:12}}>{r.start}</td>
                    <td style={{fontSize:12}}>{r.end}</td>
                    <td style={{color:"var(--terra)",fontWeight:700}}>₹{r.rent.toLocaleString()}</td>
                    <td>₹{r.deposit.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${r.status==="active"?"badge-green":r.status==="expired"?"badge-error":"badge-ink"}`}>
                        <span className="badge-dot"/>{r.status}
                      </span>
                    </td>
                    <td>
                      <div className="td-actions">
                        <div className="btn-icon" title="View">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        </div>
                        {r.status==="active" && (
                          <div className="btn-icon" title="Pay Rent">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PaymentHistory.jsx
// ─────────────────────────────────────────────
export function PaymentHistory() {
  const { user } = useAuth();
  const currentUser = user || {};
  const [payments, setPayments] = useState([]);
  const [isLoadingPayments, setIsLoadingPayments] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      if (!currentUser?.id && !currentUser?._id) {
        setPayments([]);
        setIsLoadingPayments(false);
        return;
      }

      try {
        setIsLoadingPayments(true);
        const tenantId = currentUser.id || currentUser._id;
        const response = await axios.get(`${API_BASE_URL}/payments`, {
          params: { tenant: tenantId },
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

        const normalizedPayments = (Array.isArray(response.data) ? response.data : []).map((payment) => ({
          id: payment._id,
          asset: payment.assetName,
          date: payment.dueDate ? new Date(payment.dueDate).toLocaleDateString() : "-",
          amount: Number(payment.amount || 0),
          method: "Online",
          status: payment.status || "pending",
          rental: "-",
        }));

        setPayments(normalizedPayments);
      } catch (error) {
        console.error("Failed to fetch payments", error);
        setPayments([]);
      } finally {
        setIsLoadingPayments(false);
      }
    };

    fetchPayments();
  }, [currentUser?.id, currentUser?._id]);

  const total = payments.filter(p=>p.status==="paid").reduce((s,p)=>s+p.amount,0);
  const pending = payments.filter(p=>p.status==="pending").reduce((s,p)=>s+p.amount,0);

  return (
    <div className="dash-layout">
      <Sidebar role={currentUser.role} user={currentUser}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">User Portal</div>
            <div className="header-page-title">Payment <em style={{fontStyle:"italic",color:"var(--terra)"}}>History</em></div>
          </div>
          <div className="header-right">
            <button className="btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              Pay Now
            </button>
          </div>
        </header>
        <div className="dash-body">

          {/* Summary cards */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,marginBottom:28}} className="fade-up">
            {[
              {label:"Total Paid",    val:`₹${total.toLocaleString()}`,   icon:"✅", bg:"forest"},
              {label:"Pending",       val:`₹${pending.toLocaleString()}`, icon:"⏳", bg:"warn"},
              {label:"Transactions",  val:payments.length,                icon:"📋", bg:"terra"},
            ].map((s,i)=>(
              <div className="stat-card" key={i}>
                <div className={`stat-card-icon ${s.bg}`}>{s.icon}</div>
                <div className="stat-card-num">{s.val}</div>
                <div className="stat-card-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="table-wrap fade-up">
            <table className="rw-table">
              <thead>
                <tr><th>Txn ID</th><th>Asset</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Receipt</th></tr>
              </thead>
              <tbody>
                {isLoadingPayments ? (
                  <tr>
                    <td colSpan="7" style={{textAlign:"center",padding:"18px"}}>
                      <div style={{display:"inline-flex",alignItems:"center",gap:10,color:"var(--muted)"}}>
                        <div style={{width:18,height:18,border:"2px solid var(--cream3)",borderTopColor:"var(--terra)",borderRadius:"50%",animation:"spin 0.8s linear infinite"}} />
                        Loading payments...
                      </div>
                    </td>
                  </tr>
                ) : payments.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{textAlign:"center",color:"var(--muted)",padding:"18px"}}>No payments found.</td>
                  </tr>
                ) : (
                  payments.map(p=>(
                  <tr key={p.id}>
                    <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{p.id}</td>
                    <td><strong style={{fontFamily:"'Playfair Display',serif"}}>{p.asset}</strong></td>
                    <td style={{fontSize:12}}>{p.date}</td>
                    <td style={{color:"var(--terra)",fontWeight:700}}>₹{p.amount.toLocaleString()}</td>
                    <td><span className="badge badge-ink">{p.method}</span></td>
                    <td>
                      <span className={`badge ${p.status==="paid"?"badge-green":"badge-warn"}`}>
                        <span className="badge-dot"/>{p.status}
                      </span>
                    </td>
                    <td>
                      {p.status==="paid" && (
                        <div className="btn-icon">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                        </div>
                      )}
                      {p.status==="pending" && (
                        <button className="btn-primary" style={{padding:"6px 12px",fontSize:10}}>Pay</button>
                      )}
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// UserProfile.jsx
// ─────────────────────────────────────────────
export function UserProfile() {
  const { user } = useAuth();
  const currentUser = user || {};
  const [form, setForm] = useState({
    name: currentUser.name || "",
    email: currentUser.email || "",
    phone:"9876543210",
    address:"Anna Nagar, Chennai",
    bio:"Property owner managing residential assets."
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(()=>setSaved(false),2500); };

  return (
    <div className="dash-layout">
      <Sidebar role={currentUser.role} user={{name:form.name, email:form.email}}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">User Portal</div>
            <div className="header-page-title">My <em style={{fontStyle:"italic",color:"var(--terra)"}}>Profile</em></div>
          </div>
          <div className="header-right">
            <button className="btn-primary" onClick={handleSave}>
              {saved?"✓ Saved!":"Save Changes"}
            </button>
          </div>
        </header>
        <div className="dash-body">
          <div style={{display:"grid",gridTemplateColumns:"280px 1fr",gap:24}} className="fade-up">

            {/* Avatar card */}
            <div>
              <div className="card" style={{textAlign:"center",padding:32}}>
                <div style={{width:80,height:80,borderRadius:"50%",background:"var(--terra)",color:"var(--white)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:700,margin:"0 auto 16px"}}>
                  {form.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                </div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:"var(--ink)",marginBottom:4}}>{form.name}</div>
                <div style={{fontSize:12,color:"var(--muted)",marginBottom:16}}>{form.email}</div>
                <span className="badge badge-green"><span className="badge-dot"/>Active User</span>
                <div style={{marginTop:20,paddingTop:20,borderTop:"1px solid var(--cream3)"}}>
                  {[{l:"Member Since",v:"Jan 2025"},{l:"Total Rentals",v:"11"},{l:"Payments",v:"5"}].map(s=>(
                    <div key={s.l} style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <span style={{fontSize:12,color:"var(--muted)"}}>{s.l}</span>
                      <span style={{fontSize:12,fontWeight:600,color:"var(--ink2)"}}>{s.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Edit form */}
            <div className="card">
              <div style={{marginBottom:20}}>
                <div className="section-eyebrow">Account</div>
                <div className="section-title" style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700}}>Personal <em>Information</em></div>
              </div>
              <div className="form-grid">
                {[
                  {label:"Full Name",    key:"name",    type:"text",  placeholder:"Your name"},
                  {label:"Email",        key:"email",   type:"email", placeholder:"Email address"},
                  {label:"Phone",        key:"phone",   type:"tel",   placeholder:"Phone number"},
                  {label:"Address",      key:"address", type:"text",  placeholder:"Your address"},
                ].map(f=>(
                  <div className="form-group" key={f.key}>
                    <label className="form-label">{f.label}</label>
                    <input className="form-input" type={f.type} value={form[f.key]} placeholder={f.placeholder}
                      onChange={e=>setForm({...form,[f.key]:e.target.value})}/>
                  </div>
                ))}
                <div className="form-group full">
                  <label className="form-label">Bio</label>
                  <textarea className="form-input" value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})}/>
                </div>
              </div>

              {/* Change password */}
              <div style={{marginTop:28,paddingTop:24,borderTop:"1px solid var(--cream3)"}}>
                <div className="section-eyebrow" style={{marginBottom:16}}>Security</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input className="form-input" type="password" placeholder="••••••••"/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input className="form-input" type="password" placeholder="New password"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
