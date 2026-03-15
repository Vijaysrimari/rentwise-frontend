import { useState } from "react";
import Sidebar from "../Sidebar";
import "../Dashboard.css";

const mockAdmin = { name: "Admin User", email: "admin@rentwise.com" };

// ─────────────────── shared mock data ───────────────────
const assetsList = [
  { id:"A001", name:"2BHK Apartment",   cat:"House",      price:1500, status:"occupied", owner:"Ramesh Kumar" },
  { id:"A002", name:"Independent Villa",cat:"House",      price:3500, status:"vacant",   owner:"Suresh Babu"  },
  { id:"A003", name:"MacBook Pro",      cat:"Tech Asset", price:600,  status:"occupied", owner:"Admin"        },
  { id:"A004", name:"Honda City Car",   cat:"Vehicles",   price:1500, status:"vacant",   owner:"Karthik Raja" },
  { id:"A005", name:"Sofa Set 3+1+1",   cat:"Furniture",  price:300,  status:"vacant",   owner:"Admin"        },
  { id:"A006", name:"Electric Drill",   cat:"Tools",      price:150,  status:"vacant",   owner:"Admin"        },
];

const tenantsList = [
  { id:"T001", name:"Arun Selvam",   email:"arun@gmail.com",   phone:"9876543210", asset:"2BHK Apartment",  status:"active"   },
  { id:"T002", name:"Priya Sharma",  email:"priya@gmail.com",  phone:"9123456789", asset:"MacBook Pro",     status:"active"   },
  { id:"T003", name:"Karthik Raja",  email:"karthik@gmail.com",phone:"9234567890", asset:"None",            status:"inactive" },
  { id:"T004", name:"Meena Devi",    email:"meena@gmail.com",  phone:"9345678901", asset:"Sofa Set",        status:"active"   },
];

const rentalsList = [
  { id:"R012", tenant:"Arun Selvam",  asset:"2BHK Apartment", start:"01 Feb 2025", end:"01 Aug 2025", rent:1500, deposit:30000, status:"active"    },
  { id:"R011", tenant:"Priya Sharma", asset:"MacBook Pro",    start:"10 Mar 2025", end:"10 Apr 2025", rent:600,  deposit:5000,  status:"active"    },
  { id:"R010", tenant:"Karthik Raja", asset:"Honda City",     start:"15 Jan 2025", end:"15 Feb 2025", rent:1500, deposit:10000, status:"expired"   },
  { id:"R009", tenant:"Meena Devi",   asset:"Sofa Set",       start:"01 Dec 2024", end:"01 Jun 2025", rent:300,  deposit:2000,  status:"active"    },
];

const paymentsList = [
  { id:"P001", tenant:"Arun Selvam",  rental:"R012", date:"01 Mar 2025", amount:1500, method:"UPI",  status:"paid"    },
  { id:"P002", tenant:"Priya Sharma", rental:"R011", date:"10 Mar 2025", amount:600,  method:"Card", status:"paid"    },
  { id:"P003", tenant:"Arun Selvam",  rental:"R012", date:"01 Apr 2025", amount:1500, method:"Cash", status:"overdue" },
  { id:"P004", tenant:"Meena Devi",   rental:"R009", date:"01 Jan 2025", amount:300,  method:"UPI",  status:"paid"    },
];

// ─────────────────── MANAGE ASSETS ───────────────────
export function ManageAssets() {
  const [assets, setAssets] = useState(assetsList);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name:"", cat:"House", price:"", status:"vacant", owner:"" });
  const cats = ["House","Furniture","Tools","Vehicles","Tech Asset","Electronics"];

  const openAdd  = () => { setEditItem(null); setForm({name:"",cat:"House",price:"",status:"vacant",owner:""}); setShowModal(true); };
  const openEdit = (a) => { setEditItem(a); setForm({...a}); setShowModal(true); };
  const handleSave = () => {
    if(editItem) setAssets(assets.map(a=>a.id===editItem.id?{...a,...form}:a));
    else setAssets([...assets,{...form,id:`A00${assets.length+1}`,price:Number(form.price)}]);
    setShowModal(false);
  };
  const handleDelete = (id) => setAssets(assets.filter(a=>a.id!==id));

  return (
    <div className="dash-layout">
      <Sidebar role="admin" user={mockAdmin}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">Admin Panel</div>
            <div className="header-page-title">Manage <em style={{fontStyle:"italic",color:"var(--terra)"}}>Assets</em></div>
          </div>
          <div className="header-right">
            <button className="btn-primary" onClick={openAdd}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Asset
            </button>
          </div>
        </header>
        <div className="dash-body">
          <div className="table-wrap fade-up">
            <table className="rw-table">
              <thead><tr><th>ID</th><th>Asset Name</th><th>Category</th><th>Daily Rent</th><th>Owner</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {assets.map(a=>(
                  <tr key={a.id}>
                    <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{a.id}</td>
                    <td><strong style={{fontFamily:"'Playfair Display',serif"}}>{a.name}</strong></td>
                    <td><span className="badge badge-ink">{a.cat}</span></td>
                    <td style={{color:"var(--terra)",fontWeight:700}}>₹{a.price.toLocaleString()}/day</td>
                    <td style={{fontSize:13}}>{a.owner}</td>
                    <td><span className={`badge ${a.status==="vacant"?"badge-green":"badge-terra"}`}><span className="badge-dot"/>{a.status}</span></td>
                    <td>
                      <div className="td-actions">
                        <div className="btn-icon" onClick={()=>openEdit(a)} title="Edit">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </div>
                        <div className="btn-icon danger" onClick={()=>handleDelete(a.id)} title="Delete">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={()=>setShowModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editItem?"Edit":"Add"} <em>Asset</em></div>
              <button className="modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Asset Name</label>
                  <input className="form-input" placeholder="e.g. 2BHK Apartment" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})}>
                    {cats.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Daily Rent (₹)</label>
                  <input className="form-input" type="number" placeholder="1500" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-input" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    <option value="vacant">Vacant</option>
                    <option value="occupied">Occupied</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Owner</label>
                  <input className="form-input" placeholder="Owner name" value={form.owner} onChange={e=>setForm({...form,owner:e.target.value})}/>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>{editItem?"Save Changes":"Add Asset"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────── MANAGE TENANTS ───────────────────
export function ManageTenants() {
  const [tenants, setTenants] = useState(tenantsList);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", asset:"" });

  const handleSave = () => {
    setTenants([...tenants,{...form,id:`T00${tenants.length+1}`,status:"active"}]);
    setShowModal(false); setForm({name:"",email:"",phone:"",asset:""});
  };

  return (
    <div className="dash-layout">
      <Sidebar role="admin" user={mockAdmin}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">Admin Panel</div>
            <div className="header-page-title">Manage <em style={{fontStyle:"italic",color:"var(--terra)"}}>Tenants</em></div>
          </div>
          <div className="header-right">
            <button className="btn-primary" onClick={()=>setShowModal(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Tenant
            </button>
          </div>
        </header>
        <div className="dash-body">
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}} className="fade-up">
            {[
              {icon:"👥",label:"Total Tenants", val:tenants.length,            bg:"terra"},
              {icon:"✅",label:"Active",         val:tenants.filter(t=>t.status==="active").length,   bg:"forest"},
              {icon:"⏸️",label:"Inactive",       val:tenants.filter(t=>t.status==="inactive").length, bg:"ink"},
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
              <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Assigned Asset</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {tenants.map(t=>(
                  <tr key={t.id}>
                    <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{t.id}</td>
                    <td>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <div style={{width:30,height:30,borderRadius:"50%",background:"var(--terra)",color:"var(--white)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>
                          {t.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                        </div>
                        <strong>{t.name}</strong>
                      </div>
                    </td>
                    <td style={{fontSize:12,color:"var(--muted)"}}>{t.email}</td>
                    <td style={{fontSize:12}}>{t.phone}</td>
                    <td>{t.asset!=="None"?<span className="badge badge-terra">{t.asset}</span>:<span style={{color:"var(--muted2)",fontSize:12}}>—</span>}</td>
                    <td><span className={`badge ${t.status==="active"?"badge-green":"badge-ink"}`}><span className="badge-dot"/>{t.status}</span></td>
                    <td>
                      <div className="td-actions">
                        <div className="btn-icon"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
                        <div className="btn-icon danger" onClick={()=>setTenants(tenants.filter(x=>x.id!==t.id))}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={()=>setShowModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add <em>Tenant</em></div>
              <button className="modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                {[{l:"Full Name",f:"name",p:"Tenant name"},{l:"Email",f:"email",p:"email@example.com"},{l:"Phone",f:"phone",p:"9876543210"},{l:"Assigned Asset",f:"asset",p:"Asset name"}].map(x=>(
                  <div className="form-group" key={x.f}>
                    <label className="form-label">{x.l}</label>
                    <input className="form-input" placeholder={x.p} value={form[x.f]} onChange={e=>setForm({...form,[x.f]:e.target.value})}/>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>Add Tenant</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────── MANAGE RENTALS ───────────────────
export function ManageRentals() {
  const [rentals, setRentals] = useState(rentalsList);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ tenant:"", asset:"", start:"", end:"", rent:"", deposit:"" });

  const handleSave = () => {
    setRentals([...rentals,{...form,id:`R0${rentals.length+13}`,rent:Number(form.rent),deposit:Number(form.deposit),status:"active"}]);
    setShowModal(false);
  };

  return (
    <div className="dash-layout">
      <Sidebar role="admin" user={mockAdmin}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">Admin Panel</div>
            <div className="header-page-title">Manage <em style={{fontStyle:"italic",color:"var(--terra)"}}>Rentals</em></div>
          </div>
          <div className="header-right">
            <button className="btn-primary" onClick={()=>setShowModal(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              New Rental
            </button>
          </div>
        </header>
        <div className="dash-body">
          <div className="table-wrap fade-up">
            <table className="rw-table">
              <thead><tr><th>ID</th><th>Tenant</th><th>Asset</th><th>Start</th><th>End</th><th>Rent/Day</th><th>Deposit</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {rentals.map(r=>(
                  <tr key={r.id}>
                    <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{r.id}</td>
                    <td><strong>{r.tenant}</strong></td>
                    <td style={{color:"var(--ink2)"}}>{r.asset}</td>
                    <td style={{fontSize:12}}>{r.start}</td>
                    <td style={{fontSize:12}}>{r.end}</td>
                    <td style={{color:"var(--terra)",fontWeight:700}}>₹{r.rent.toLocaleString()}</td>
                    <td>₹{r.deposit.toLocaleString()}</td>
                    <td><span className={`badge ${r.status==="active"?"badge-green":r.status==="expired"?"badge-error":"badge-ink"}`}><span className="badge-dot"/>{r.status}</span></td>
                    <td>
                      <div className="td-actions">
                        <div className="btn-icon"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
                        <div className="btn-icon danger" onClick={()=>setRentals(rentals.filter(x=>x.id!==r.id))}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={()=>setShowModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Create <em>Rental</em></div>
              <button className="modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                {[{l:"Tenant Name",f:"tenant",p:"Tenant"},{l:"Asset Name",f:"asset",p:"Asset"},{l:"Start Date",f:"start",t:"date"},{l:"End Date",f:"end",t:"date"},{l:"Daily Rent (₹)",f:"rent",p:"1500"},{l:"Security Deposit (₹)",f:"deposit",p:"30000"}].map(x=>(
                  <div className="form-group" key={x.f}>
                    <label className="form-label">{x.l}</label>
                    <input className="form-input" type={x.t||"text"} placeholder={x.p||""} value={form[x.f]} onChange={e=>setForm({...form,[x.f]:e.target.value})}/>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>Create Rental</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────── MANAGE PAYMENTS ───────────────────
export function ManagePayments() {
  const [payments, setPayments] = useState(paymentsList);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ tenant:"", rental:"", amount:"", method:"UPI", date:"" });

  const handleSave = () => {
    setPayments([...payments,{...form,id:`P00${payments.length+1}`,amount:Number(form.amount),status:"paid"}]);
    setShowModal(false);
  };

  const total   = payments.filter(p=>p.status==="paid").reduce((s,p)=>s+p.amount,0);
  const overdue = payments.filter(p=>p.status==="overdue").reduce((s,p)=>s+p.amount,0);

  return (
    <div className="dash-layout">
      <Sidebar role="admin" user={mockAdmin}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">Admin Panel</div>
            <div className="header-page-title">Manage <em style={{fontStyle:"italic",color:"var(--terra)"}}>Payments</em></div>
          </div>
          <div className="header-right">
            <button className="btn-primary" onClick={()=>setShowModal(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Log Payment
            </button>
          </div>
        </header>
        <div className="dash-body">
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}} className="fade-up">
            {[
              {icon:"✅",label:"Total Collected",  val:`₹${total.toLocaleString()}`,   bg:"forest"},
              {icon:"🚨",label:"Overdue Amount",   val:`₹${overdue.toLocaleString()}`, bg:"terra"},
              {icon:"📋",label:"Transactions",     val:payments.length,                bg:"ink"},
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
              <thead><tr><th>ID</th><th>Tenant</th><th>Rental</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {payments.map(p=>(
                  <tr key={p.id}>
                    <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{p.id}</td>
                    <td><strong>{p.tenant}</strong></td>
                    <td style={{fontFamily:"monospace",fontSize:12,color:"var(--muted)"}}>{p.rental}</td>
                    <td style={{fontSize:12}}>{p.date}</td>
                    <td style={{color:"var(--terra)",fontWeight:700}}>₹{p.amount.toLocaleString()}</td>
                    <td><span className="badge badge-ink">{p.method}</span></td>
                    <td><span className={`badge ${p.status==="paid"?"badge-green":p.status==="overdue"?"badge-error":"badge-warn"}`}><span className="badge-dot"/>{p.status}</span></td>
                    <td>
                      <div className="td-actions">
                        {p.status==="overdue"&&<button className="btn-primary" style={{padding:"5px 10px",fontSize:10}}>Mark Paid</button>}
                        <div className="btn-icon"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={()=>setShowModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Log <em>Payment</em></div>
              <button className="modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group"><label className="form-label">Tenant Name</label><input className="form-input" placeholder="Tenant" value={form.tenant} onChange={e=>setForm({...form,tenant:e.target.value})}/></div>
                <div className="form-group"><label className="form-label">Rental ID</label><input className="form-input" placeholder="R012" value={form.rental} onChange={e=>setForm({...form,rental:e.target.value})}/></div>
                <div className="form-group"><label className="form-label">Amount (₹)</label><input className="form-input" type="number" placeholder="1500" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></div>
                <div className="form-group"><label className="form-label">Payment Date</label><input className="form-input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div>
                <div className="form-group"><label className="form-label">Method</label><select className="form-input" value={form.method} onChange={e=>setForm({...form,method:e.target.value})}><option>UPI</option><option>Card</option><option>Cash</option><option>Bank Transfer</option></select></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>Log Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────── REPORTS ───────────────────
const months6 = ["Nov","Dec","Jan","Feb","Mar","Apr"];
const revData  = [55,70,60,85,75,100];
const occData  = [40,50,65,70,80,78];

export function Reports() {
  return (
    <div className="dash-layout">
      <Sidebar role="admin" user={mockAdmin}/>
      <div className="dash-main">
        <header className="dash-header">
          <div className="header-left">
            <div className="header-page-label">Admin Panel</div>
            <div className="header-page-title">Reports & <em style={{fontStyle:"italic",color:"var(--terra)"}}>Analytics</em></div>
          </div>
          <div className="header-right">
            <button className="btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              Export PDF
            </button>
          </div>
        </header>
        <div className="dash-body">

          {/* KPI Cards */}
          <div className="stat-grid fade-up" style={{marginBottom:28}}>
            {[
              {icon:"💰",label:"Total Revenue",    num:"₹14.4L", change:"↑ 18% YOY",   dir:"up",  bg:"terra"},
              {icon:"🏠",label:"Occupancy Rate",   num:"72%",    change:"↑ 8% vs last", dir:"up",  bg:"forest"},
              {icon:"📄",label:"Total Rentals",    num:"47",     change:"All time",      dir:"up",  bg:"ink"},
              {icon:"🚨",label:"Overdue Payments", num:"₹4,500", change:"2 pending",     dir:"down",bg:"warn"},
            ].map((s,i)=>(
              <div className="stat-card" key={i}>
                <div className={`stat-card-icon ${s.bg}`}>{s.icon}</div>
                <div className="stat-card-num">{s.num}</div>
                <div className="stat-card-label">{s.label}</div>
                <div className={`stat-card-change ${s.dir}`}>{s.change}</div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:24}} className="fade-up">
            <div className="card">
              <div className="section-hdr" style={{marginBottom:20}}>
                <div className="section-hdr-left">
                  <div className="section-eyebrow">Revenue</div>
                  <div className="section-title">Monthly <em>Collections</em></div>
                </div>
              </div>
              <div className="chart-bar-wrap">
                {months6.map((m,i)=>(
                  <div className="chart-bar-col" key={m}>
                    <div className="chart-bar" style={{height:`${revData[i]}%`}}/>
                    <div className="chart-label">{m}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="section-hdr" style={{marginBottom:20}}>
                <div className="section-hdr-left">
                  <div className="section-eyebrow">Occupancy</div>
                  <div className="section-title">Asset <em>Utilization</em></div>
                </div>
              </div>
              <div className="chart-bar-wrap">
                {months6.map((m,i)=>(
                  <div className="chart-bar-col" key={m}>
                    <div className="chart-bar forest" style={{height:`${occData[i]}%`}}/>
                    <div className="chart-label">{m}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Category Revenue */}
          <div className="card fade-up">
            <div className="section-hdr" style={{marginBottom:20}}>
              <div className="section-hdr-left">
                <div className="section-eyebrow">Breakdown</div>
                <div className="section-title">Revenue by <em>Category</em></div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {[
                {cat:"House",       pct:42, amt:"₹6,04,800", color:"var(--terra)"},
                {cat:"Vehicles",    pct:23, amt:"₹3,31,200", color:"var(--forest)"},
                {cat:"Tech Asset",  pct:15, amt:"₹2,16,000", color:"var(--ink2)"},
                {cat:"Electronics", pct:10, amt:"₹1,44,000", color:"var(--warning)"},
                {cat:"Furniture",   pct:6,  amt:"₹86,400",   color:"var(--muted)"},
                {cat:"Tools",       pct:4,  amt:"₹57,600",   color:"var(--muted2)"},
              ].map(r=>(
                <div key={r.cat} style={{display:"grid",gridTemplateColumns:"100px 1fr 100px",alignItems:"center",gap:12}}>
                  <span style={{fontSize:12,fontWeight:600,color:"var(--ink2)"}}>{r.cat}</span>
                  <div style={{height:8,background:"var(--cream3)",borderRadius:4}}>
                    <div style={{height:"100%",width:`${r.pct}%`,background:r.color,borderRadius:4,transition:"width 1s ease"}}/>
                  </div>
                  <span style={{fontSize:12,color:"var(--muted)",textAlign:"right"}}>{r.amt}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
