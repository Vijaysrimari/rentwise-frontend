import { useEffect, useMemo, useState } from "react";
import TenantLayout, { TenantHeader } from "./TenantLayout";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";
import "./TenantPages.css";

export default function TenantPayments() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [payModal, setPayModal] = useState(null);
  const [method, setMethod] = useState("upi");
  const [note, setNote] = useState("");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [bankName, setBankName] = useState("");
  const [payLoading, setPayLoading] = useState(false);
  const [payError, setPayError] = useState("");
  const [paySuccess, setPaySuccess] = useState(null);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/payments");
      setPayments(Array.isArray(response.data) ? response.data : []);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Failed to load payments.");
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const normalizedPayments = useMemo(
    () =>
      payments.map((p) => ({
        id: p._id || p.id,
        asset: p.assetName || p.asset || "Asset",
        date: p.dueDate ? new Date(p.dueDate).toLocaleDateString() : p.date || "-",
        amount: Number(p.amount || 0),
        method: p.method || "—",
        status: p.status || "pending",
        dueDate: p.dueDate,
        rentalId: p.rentalId || p.rental || p._id,
        paymentDetails: p.paymentDetails || {},
      })),
    [payments],
  );

  const paid = normalizedPayments.filter((p) => p.status === "paid");
  const pending = normalizedPayments.filter((p) => p.status === "pending" || p.status === "overdue");
  const totalPaid = paid.reduce((s, p) => s + p.amount, 0);

  const openPayModal = (payment) => {
    setPaySuccess(null);
    setPayModal(payment);
    setMethod("upi");
    setNote("");
    setUpiId("");
    setCardNumber("");
    setCardHolder("");
    setBankName("");
    setPayError("");
  };

  const formatCard = (val) => {
    const digits = val.replace(/\D/g, "")
      .slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const handlePay = async () => {
    try {
      setPayLoading(true);
      setPayError("");

      if (!payModal?.id && !payModal?._id) {
        setPayError("No pending payment found.");
        return;
      }
      const res = await api.post("/payments/pay", {
        paymentId: payModal._id || payModal.id,
        method: method.toLowerCase(),
        note,
        upiId,
        cardNumber: cardNumber.replace(/\s/g, ""),
        cardHolder,
        bankName,
      });

      setPaySuccess(res.data.payment);
      setPayModal(null);

      const list = await api.get("/payments");
      setPayments(list.data || []);

    } catch (err) {
      setPayError(
        err.response?.data?.message ||
        "Payment failed. Try again."
      );
    } finally {
      setPayLoading(false);
    }
  };

  return (
    <TenantLayout user={user}>
      <TenantHeader eyebrow="Tenant Portal" title="Payment <em>History</em>">
        {pending.length > 0 && (
          <button className="btn-terra" onClick={() => openPayModal(pending[0])}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
            Pay Rent
          </button>
        )}
      </TenantHeader>

      <div className="t-body">
        {paySuccess && (
          <div style={{
            padding: "16px 20px",
            background: "rgba(45,80,22,0.08)",
            border: "1.5px solid var(--forest)",
            borderRadius: 3, marginBottom: 20,
          }}>
            <div style={{
              display: "flex",
              alignItems: "center", gap: 10,
              marginBottom: 10
            }}>
              <span style={{ fontSize: 28 }}>✅</span>
              <div>
                <div style={{
                  fontWeight: 700,
                  color: "var(--forest)", fontSize: 15
                }}>
                  Payment Successful!
                </div>
                <div style={{
                  fontSize: 12, color: "var(--muted)"
                }}>
                  Receipt: {paySuccess.receiptId}
                </div>
              </div>
              <button
                onClick={() => setPaySuccess(null)}
                style={{
                  marginLeft: "auto", background: "none",
                  border: "none", cursor: "pointer",
                  color: "var(--muted)", fontSize: 18
                }}
              >✕</button>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 12, fontSize: 12
            }}>
              <div style={{
                background: "white", padding: "10px 12px",
                borderRadius: 2
              }}>
                <div style={{ color: "var(--muted)" }}>
                  Amount Paid
                </div>
                <div style={{
                  fontWeight: 700, color: "var(--forest)",
                  fontSize: 16
                }}>
                  ₹{paySuccess.amount
                    ?.toLocaleString("en-IN")}
                </div>
              </div>
              <div style={{
                background: "white", padding: "10px 12px",
                borderRadius: 2
              }}>
                <div style={{ color: "var(--muted)" }}>
                  Method
                </div>
                <div style={{
                  fontWeight: 700,
                  textTransform: "capitalize"
                }}>
                  {paySuccess.method}
                </div>
              </div>
              <div style={{
                background: "white", padding: "10px 12px",
                borderRadius: 2
              }}>
                <div style={{ color: "var(--muted)" }}>
                  Date
                </div>
                <div style={{ fontWeight: 700 }}>
                  {new Date(paySuccess.paymentDate)
                    .toLocaleDateString("en-IN")}
                </div>
              </div>
            </div>
            {paySuccess.paymentDetails?.upiId && (
              <div style={{
                marginTop: 8, fontSize: 12,
                color: "var(--muted)"
              }}>
                UPI: {paySuccess.paymentDetails.upiId}
              </div>
            )}
            {paySuccess.paymentDetails?.cardNumber && (
              <div style={{
                marginTop: 8, fontSize: 12,
                color: "var(--muted)"
              }}>
                Card: {paySuccess.paymentDetails.cardNumber}
              </div>
            )}
            {paySuccess.paymentDetails?.bankName && (
              <div style={{
                marginTop: 8, fontSize: 12,
                color: "var(--muted)"
              }}>
                Bank: {paySuccess.paymentDetails.bankName}
              </div>
            )}
          </div>
        )}

        <div className="t-stat-grid t-fade-up">
          {[
            { icon: "✅", lbl: "Total Paid", val: `₹${totalPaid.toLocaleString()}`, sub: `${paid.length} payments`, bg: "var(--forest-pale)" },
            { icon: "⏳", lbl: "Pending", val: `₹${pending.reduce((s, p) => s + p.amount, 0).toLocaleString()}`, sub: `${pending.length} due`, bg: "rgba(196,134,45,0.1)" },
            { icon: "📋", lbl: "Transactions", val: normalizedPayments.length, sub: "All time", bg: "rgba(58,53,39,0.06)" },
            { icon: "📅", lbl: "Next Due", val: pending[0]?.date || "-", sub: "Upcoming", bg: "var(--terra-pale)" },
          ].map((s, i) => (
            <div className="t-stat-card" key={i}>
              <div className="t-stat-icon" style={{ background: s.bg }}>{s.icon}</div>
              <div className="t-stat-num">{s.val}</div>
              <div className="t-stat-lbl">{s.lbl}</div>
              <div className="t-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        {pending.length > 0 && (
          <div className="t-fade-up" style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", background: "rgba(185,64,64,0.07)", border: "1.5px solid rgba(185,64,64,0.2)", borderRadius: 3, marginBottom: 20 }}>
            <span style={{ fontSize: 18 }}>🚨</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--error)" }}>Payment Due — ₹{pending[0].amount.toLocaleString()}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>Due date: {pending[0].date} — Please pay to avoid late fees</div>
            </div>
            <button className="btn-terra" style={{ padding: "7px 16px", fontSize: 10 }} onClick={() => openPayModal(pending[0])}>Pay Now →</button>
          </div>
        )}

        <div className="t-sec-hdr t-fade-up">
          <div className="t-sec-l">
            <div className="t-eyebrow">History</div>
            <div className="t-sec-title">All <em>Transactions</em></div>
          </div>
          <button className="btn-outline">Export</button>
        </div>

        {loading ? (
          <div className="t-empty"><div className="t-empty-icon">⏳</div><div className="t-empty-title">Loading payments...</div></div>
        ) : error ? (
          <div className="t-empty"><div className="t-empty-icon">⚠️</div><div className="t-empty-title">{error}</div></div>
        ) : normalizedPayments.length === 0 ? (
          <div className="t-table-wrap">
            <div className="t-empty">
              <div className="t-empty-icon">💳</div>
              <div className="t-empty-title">No Payments Yet</div>
              <div className="t-empty-desc">Your payment history will appear here once you make your first payment.</div>
            </div>
          </div>
        ) : (
          <div className="t-table-wrap t-fade-up">
            <table className="t-table">
              <thead>
                <tr><th>Txn ID</th><th>Asset</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Receipt</th></tr>
              </thead>
              <tbody>
                {normalizedPayments.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontFamily: "monospace", fontSize: 11, color: "var(--muted)" }}>{p.id}</td>
                    <td><strong style={{ fontFamily: "'Playfair Display',serif" }}>{p.asset}</strong></td>
                    <td style={{ fontSize: 12 }}>{p.date}</td>
                    <td style={{ color: "var(--terra)", fontWeight: 700 }}>₹{p.amount.toLocaleString()}</td>
                    <td>
                      {p.method !== "—" ? <span className="t-badge t-badge-ink">{p.method}</span> : <span style={{ color: "var(--muted2)", fontSize: 12 }}>—</span>}
                    </td>
                    <td>
                      <span className={`t-badge ${p.status === "paid" ? "t-badge-green" : p.status === "pending" ? "t-badge-warn" : "t-badge-error"}`}>
                        <span className="t-bdot" />{p.status}
                      </span>
                    </td>
                    <td>
                      {p.status === "paid" ? (
                        <button style={{ width: 28, height: 28, background: "var(--cream2)", border: "1px solid var(--cream3)", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} title="Download receipt">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                        </button>
                      ) : (
                        <button className="btn-terra" style={{ padding: "5px 12px", fontSize: 10 }} onClick={() => openPayModal(p)}>Pay</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {payModal && (
        <div style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.55)",
          display: "flex", alignItems: "center",
          justifyContent: "center", zIndex: 1000,
        }} onClick={() => setPayModal(null)}>

          <div style={{
            background: "var(--cream)",
            borderRadius: 4, padding: 28,
            maxWidth: 440, width: "90%",
            maxHeight: "90vh", overflowY: "auto",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
          }} onClick={e => e.stopPropagation()}>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center", marginBottom: 20
            }}>
              <div>
                <div style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 20, fontWeight: 700,
                  color: "var(--ink)"
                }}>Pay Rent</div>
                <div style={{
                  fontSize: 12, color: "var(--muted)",
                  marginTop: 2
                }}>
                  Due: {new Date(payModal.dueDate)
                    .toLocaleDateString("en-IN")}
                </div>
              </div>
              <button onClick={() => setPayModal(null)}
                style={{
                  background: "none", border: "none",
                  fontSize: 20, cursor: "pointer",
                  color: "var(--muted)"
                }}>✕</button>
            </div>

            <div style={{
              background: "var(--cream2)",
              borderRadius: 3, padding: "14px 18px",
              textAlign: "center", marginBottom: 20
            }}>
              <div style={{
                fontSize: 10, letterSpacing: 2,
                textTransform: "uppercase",
                color: "var(--muted)", marginBottom: 4
              }}>Amount to Pay</div>
              <div style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 36, fontWeight: 700,
                color: "var(--terra)"
              }}>
                ₹{payModal.amount
                  ?.toLocaleString("en-IN")}
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{
                fontSize: 10, letterSpacing: 1.5,
                textTransform: "uppercase",
                color: "var(--muted)",
                display: "block", marginBottom: 8
              }}>Payment Method</label>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 8
              }}>
                {[
                  { val: "upi", label: "UPI", icon: "📱" },
                  { val: "card", label: "Card", icon: "💳" },
                  { val: "netbanking", label: "Net Bank", icon: "🏦" },
                  { val: "cash", label: "Cash", icon: "💵" },
                ].map((m) => (
                  <button key={m.val}
                    onClick={() => {
                      setMethod(m.val);
                      setPayError("");
                    }}
                    style={{
                      padding: "10px 4px",
                      border: "1.5px solid",
                      borderColor: method === m.val
                        ? "var(--forest)"
                        : "var(--cream3)",
                      background: method === m.val
                        ? "rgba(45,80,22,0.08)"
                        : "white",
                      borderRadius: 3,
                      cursor: "pointer",
                      textAlign: "center",
                      fontSize: 11, fontWeight: 600,
                      color: method === m.val
                        ? "var(--forest)"
                        : "var(--ink2)"
                    }}
                  >
                    <div style={{
                      fontSize: 20, marginBottom: 3
                    }}>{m.icon}</div>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {method === "upi" && (
              <div style={{ marginBottom: 16 }}>
                <label style={{
                  fontSize: 10, letterSpacing: 1.5,
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  display: "block", marginBottom: 6
                }}>UPI ID *</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={e => setUpiId(e.target.value)}
                  placeholder="yourname@paytm / @gpay / @ybl"
                  style={{
                    width: "100%", padding: "10px 12px",
                    border: "1.5px solid",
                    borderColor: upiId
                      ? "var(--forest)"
                      : "var(--cream3)",
                    borderRadius: 2, fontSize: 13,
                    boxSizing: "border-box",
                    background: "white"
                  }}
                />
                <div style={{
                  fontSize: 10, color: "var(--muted)",
                  marginTop: 4
                }}>
                  e.g. mobilenumber@paytm or
                  name@okicici
                </div>
              </div>
            )}

            {method === "card" && (
              <div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{
                    fontSize: 10, letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    display: "block", marginBottom: 6
                  }}>Card Number *</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={e => setCardNumber(
                      formatCard(e.target.value)
                    )}
                    placeholder="XXXX XXXX XXXX XXXX"
                    maxLength={19}
                    style={{
                      width: "100%", padding: "10px 12px",
                      border: "1.5px solid",
                      borderColor: cardNumber.replace(
                        /\s/g, ""
                      ).length === 16
                        ? "var(--forest)"
                        : "var(--cream3)",
                      borderRadius: 2, fontSize: 14,
                      letterSpacing: 2,
                      boxSizing: "border-box",
                      background: "white"
                    }}
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{
                    fontSize: 10, letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    display: "block", marginBottom: 6
                  }}>Card Holder Name *</label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={e => setCardHolder(
                      e.target.value
                    )}
                    placeholder="Name as on card"
                    style={{
                      width: "100%", padding: "10px 12px",
                      border: "1.5px solid",
                      borderColor: cardHolder
                        ? "var(--forest)"
                        : "var(--cream3)",
                      borderRadius: 2, fontSize: 13,
                      boxSizing: "border-box",
                      background: "white"
                    }}
                  />
                </div>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12, marginBottom: 14
                }}>
                  <div>
                    <label style={{
                      fontSize: 10, letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      display: "block", marginBottom: 6
                    }}>Expiry</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength={5}
                      style={{
                        width: "100%", padding: "10px 12px",
                        border: "1.5px solid var(--cream3)",
                        borderRadius: 2, fontSize: 13,
                        boxSizing: "border-box",
                        background: "white"
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      fontSize: 10, letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      display: "block", marginBottom: 6
                    }}>CVV</label>
                    <input
                      type="password"
                      placeholder="•••"
                      maxLength={3}
                      style={{
                        width: "100%", padding: "10px 12px",
                        border: "1.5px solid var(--cream3)",
                        borderRadius: 2, fontSize: 13,
                        boxSizing: "border-box",
                        background: "white"
                      }}
                    />
                  </div>
                </div>
                <div style={{
                  fontSize: 10, color: "var(--muted)",
                  marginBottom: 14
                }}>
                  🔒 Card details are masked before
                  storing. Only last 4 digits saved.
                </div>
              </div>
            )}

            {method === "netbanking" && (
              <div style={{ marginBottom: 16 }}>
                <label style={{
                  fontSize: 10, letterSpacing: 1.5,
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  display: "block", marginBottom: 6
                }}>Select Bank *</label>
                <select
                  value={bankName}
                  onChange={e => setBankName(
                    e.target.value
                  )}
                  style={{
                    width: "100%", padding: "10px 12px",
                    border: "1.5px solid",
                    borderColor: bankName
                      ? "var(--forest)"
                      : "var(--cream3)",
                    borderRadius: 2, fontSize: 13,
                    background: "white",
                    boxSizing: "border-box"
                  }}
                >
                  <option value="">Select your bank</option>
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                  <option>Bank of Baroda</option>
                  <option>Punjab National Bank</option>
                  <option>Canara Bank</option>
                  <option>Union Bank of India</option>
                  <option>Indian Bank</option>
                </select>
                <div style={{
                  fontSize: 10, color: "var(--muted)",
                  marginTop: 4
                }}>
                  You will be redirected to your
                  bank portal (simulated)
                </div>
              </div>
            )}

            {method === "cash" && (
              <div style={{
                padding: "14px 16px",
                background: "rgba(45,80,22,0.06)",
                border: "1.5px solid rgba(45,80,22,0.2)",
                borderRadius: 3, marginBottom: 16,
                fontSize: 13, color: "var(--forest)"
              }}>
                <div style={{
                  fontWeight: 700, marginBottom: 4
                }}>
                  💵 Cash Payment
                </div>
                <div style={{
                  fontSize: 12, color: "var(--ink2)"
                }}>
                  Pay directly to your owner/manager.
                  Click confirm to record this
                  cash payment in the system.
                </div>
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <label style={{
                fontSize: 10, letterSpacing: 1.5,
                textTransform: "uppercase",
                color: "var(--muted)",
                display: "block", marginBottom: 6
              }}>Note (optional)</label>
              <input
                type="text"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="e.g. April rent payment"
                style={{
                  width: "100%", padding: "10px 12px",
                  border: "1.5px solid var(--cream3)",
                  borderRadius: 2, fontSize: 13,
                  boxSizing: "border-box",
                  background: "white"
                }}
              />
            </div>

            {payError && (
              <div style={{
                padding: "10px 14px",
                background: "rgba(185,64,64,0.08)",
                border: "1px solid rgba(185,64,64,0.2)",
                color: "var(--error)",
                borderRadius: 2, fontSize: 12,
                marginBottom: 14
              }}>
                ⚠️ {payError}
              </div>
            )}

            <button
              onClick={handlePay}
              disabled={payLoading}
              style={{
                width: "100%", padding: "14px",
                background: "var(--forest)",
                color: "white", border: "none",
                borderRadius: 2, fontSize: 13,
                fontWeight: 700, cursor: "pointer",
                letterSpacing: 1,
                opacity: payLoading ? 0.7 : 1,
              }}
            >
              {payLoading
                ? "Processing Payment..."
                : `CONFIRM PAYMENT ₹${
                    payModal.amount
                      ?.toLocaleString("en-IN")
                  } →`}
            </button>

            <div style={{
              textAlign: "center", marginTop: 10,
              fontSize: 11, color: "var(--muted)"
            }}>
              🔒 256-bit encrypted · Simulated
              payment · Receipt generated instantly
            </div>
          </div>
        </div>
      )}
    </TenantLayout>
  );
}
