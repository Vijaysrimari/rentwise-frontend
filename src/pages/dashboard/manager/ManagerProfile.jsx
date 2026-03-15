import { useEffect, useState } from "react";
import ManagerLayout from "./ManagerLayout";
import { useAuth } from "../../../context/useAuth";
import api from "../../../utils/api";

export default function ManagerProfile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", bio: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pwdForm, setPwdForm] = useState({ current: "", newPwd: "", confirm: "" });
  const [pwdMsg, setPwdMsg] = useState({ text: "", type: "" });
  const [tab, setTab] = useState("personal");

  useEffect(() => {
    api
      .get("/auth/profile")
      .then((response) => {
        setForm({
          name: response.data.name || "",
          email: response.data.email || "",
          phone: response.data.phone || "",
          address: response.data.address || "",
          bio: response.data.bio || "",
        });
      })
      .catch(() => {
        if (!user) {
          return;
        }

        setForm({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
          bio: user.bio || "",
        });
      });
  }, [user]);

  const handleSave = async () => {
    try {
      setSaving(true);
      await api.put("/auth/profile", form);
      login({ ...user, ...form });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    if (!pwdForm.current || !pwdForm.newPwd || !pwdForm.confirm) {
      setPwdMsg({ text: "Fill all password fields", type: "error" });
      return;
    }

    if (pwdForm.newPwd !== pwdForm.confirm) {
      setPwdMsg({ text: "Passwords do not match", type: "error" });
      return;
    }

    try {
      await api.put("/auth/password", {
        currentPassword: pwdForm.current,
        newPassword: pwdForm.newPwd,
      });

      setPwdMsg({ text: "Password updated!", type: "success" });
      setPwdForm({ current: "", newPwd: "", confirm: "" });
      setTimeout(() => setPwdMsg({ text: "", type: "" }), 3000);
    } catch (error) {
      setPwdMsg({ text: error.response?.data?.message || "Failed to update password", type: "error" });
    }
  };

  const initials = (form.name || "M")
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <ManagerLayout>
      <div style={{ padding: "28px 36px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>
              Manager Portal
            </div>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
              My <em style={{ color: "var(--terra)", fontStyle: "italic" }}>Profile</em>
            </h1>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              padding: "10px 22px",
              background: saved ? "var(--forest)" : "var(--ink)",
              color: "white",
              border: "none",
              borderRadius: 2,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              cursor: "pointer",
              opacity: saving ? 0.7 : 1,
            }}
          >
            {saving ? "Saving..." : saved ? "Saved" : "Save Changes"}
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 }}>
          <div style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, padding: "24px 18px", textAlign: "center" }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "#1B3A5C",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 22,
                margin: "0 auto 12px",
              }}
            >
              {initials}
            </div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>
              {form.name || "Manager"}
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 10 }}>{form.email}</div>
            <span
              style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: 10,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 1.5,
                background: "rgba(27,58,92,0.1)",
                color: "#1B3A5C",
              }}
            >
              PROPERTY MANAGER
            </span>
          </div>

          <div>
            <div style={{ display: "flex", borderBottom: "1px solid var(--cream3)", marginBottom: 20 }}>
              {[
                ["personal", "Personal Info"],
                ["security", "Security"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  style={{
                    padding: "10px 20px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: tab === key ? "var(--forest)" : "var(--muted)",
                    borderBottom: tab === key ? "2px solid var(--forest)" : "2px solid transparent",
                    marginBottom: -1,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "personal" && (
              <div style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, padding: 24 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { label: "Full Name", key: "name", type: "text" },
                    { label: "Email", key: "email", type: "email" },
                    { label: "Phone", key: "phone", type: "tel" },
                    { label: "Address", key: "address", type: "text" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label
                        style={{
                          fontSize: 10,
                          letterSpacing: 1.5,
                          textTransform: "uppercase",
                          color: "var(--muted)",
                          display: "block",
                          marginBottom: 6,
                        }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={form[field.key]}
                        onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                        style={{
                          width: "100%",
                          padding: "9px 12px",
                          border: "1.5px solid var(--cream3)",
                          borderRadius: 2,
                          fontSize: 13,
                          background: "white",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  ))}

                  <div style={{ gridColumn: "1/-1" }}>
                    <label
                      style={{
                        fontSize: 10,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        display: "block",
                        marginBottom: 6,
                      }}
                    >
                      Bio ({form.bio.length}/200)
                    </label>
                    <textarea
                      rows={4}
                      value={form.bio}
                      onChange={(event) => setForm({ ...form, bio: event.target.value })}
                      style={{
                        width: "100%",
                        padding: "9px 12px",
                        border: "1.5px solid var(--cream3)",
                        borderRadius: 2,
                        fontSize: 13,
                        resize: "vertical",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === "security" && (
              <div style={{ background: "white", border: "1.5px solid var(--cream3)", borderRadius: 4, padding: 24, maxWidth: 420 }}>
                {[
                  { label: "Current Password", key: "current" },
                  { label: "New Password", key: "newPwd" },
                  { label: "Confirm Password", key: "confirm" },
                ].map((field) => (
                  <div key={field.key} style={{ marginBottom: 14 }}>
                    <label
                      style={{
                        fontSize: 10,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        display: "block",
                        marginBottom: 6,
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type="password"
                      value={pwdForm[field.key]}
                      onChange={(event) => setPwdForm({ ...pwdForm, [field.key]: event.target.value })}
                      style={{
                        width: "100%",
                        padding: "9px 12px",
                        border: "1.5px solid var(--cream3)",
                        borderRadius: 2,
                        fontSize: 13,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                ))}

                {pwdMsg.text && (
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: 2,
                      marginBottom: 14,
                      fontSize: 12,
                      background: pwdMsg.type === "success" ? "rgba(45,80,22,0.08)" : "rgba(185,64,64,0.08)",
                      color: pwdMsg.type === "success" ? "var(--forest)" : "var(--error)",
                    }}
                  >
                    {pwdMsg.text}
                  </div>
                )}

                <button
                  onClick={handlePasswordChange}
                  style={{
                    padding: "10px 20px",
                    background: "#1B3A5C",
                    color: "white",
                    border: "none",
                    borderRadius: 2,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Update Password
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </ManagerLayout>
  );
}
