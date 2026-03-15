import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import "./Auth.css";

const VISUAL = {
  login: {
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=80",
    title: <>Welcome<br/><em>Back</em><br/>Again</>,
    desc: "Sign back in and pick up right where you left off. Your assets are waiting.",
  },
  signup: {
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80",
    title: <>Join<br/><em>RentWise</em><br/>Today</>,
    desc: "Create your account in minutes and start managing all your rental assets in one place.",
  },
};

export default function AuthPage({ initialTab = "login" }) {
  const safeInitialTab = initialTab === "signup" ? "signup" : "login";
  const [tab, setTab] = useState(safeInitialTab);   // "login" | "signup"
  const [imgFading, setImgFading] = useState(false);
  const [imgSrc, setImgSrc] = useState(VISUAL[safeInitialTab].img);

  useEffect(() => {
    const nextTab = initialTab === "signup" ? "signup" : "login";
    setTab(nextTab);
    setImgSrc(VISUAL[nextTab].img);
  }, [initialTab]);

  // Switch tab with image crossfade
  const switchTab = (next) => {
    if (next === tab) return;
    setImgFading(true);
    setTimeout(() => {
      setImgSrc(VISUAL[next].img);
      setTab(next);
      setImgFading(false);
    }, 350);
  };

  const visual = VISUAL[tab];

  return (
    <>
      <div className="auth-wrapper">

        {/* ── LEFT VISUAL PANEL ── */}
        <div className="auth-visual">
          <img
            className={`visual-img${imgFading ? " fading" : ""}`}
            src={imgSrc}
            alt="RentWise"
          />
          <div className="visual-overlay"/>
          <div className="visual-grid"/>

          <div className="visual-content">
            {/* Logo */}
            <Link to="/" className="visual-logo">
              Rent<span>Wise</span>.
            </Link>

            {/* Headline */}
            <div className="visual-headline">
              <div className="visual-tag">
                <span className="visual-tag-line"/>
                Asset Manager
              </div>
              <div className="visual-title">{visual.title}</div>
              <div className="visual-desc">{visual.desc}</div>
            </div>

            {/* Bottom stats + category pills */}
            <div>
              <div className="visual-stats">
                <div className="v-stat">
                  <div className="v-stat-num">60+</div>
                  <div className="v-stat-label">Assets</div>
                </div>
                <div className="v-stat">
                  <div className="v-stat-num">6</div>
                  <div className="v-stat-label">Categories</div>
                </div>
                <div className="v-stat">
                  <div className="v-stat-num">500+</div>
                  <div className="v-stat-label">Renters</div>
                </div>
              </div>
              <div className="visual-cats">
                {["🏠 House","🪑 Furniture","🔧 Tools","🚗 Vehicles","💻 Tech","📺 Electronics"].map(c => (
                  <span key={c} className="v-cat">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT FORM PANEL ── */}
        <div className="auth-form-panel">

          {/* Tabs */}
          <div className="auth-tabs">
            <button
              className={`tab-btn${tab === "login" ? " active" : ""}`}
              onClick={() => switchTab("login")}
            >
              Sign In
            </button>
            <button
              className={`tab-btn${tab === "signup" ? " active" : ""}`}
              onClick={() => switchTab("signup")}
            >
              Create Account
            </button>
          </div>

          {/* Render active form */}
          {tab === "login"
            ? <Login  key="login"  onSwitch={() => switchTab("signup")} />
            : <Signup key="signup" onSwitch={() => switchTab("login")}  />
          }

        </div>
      </div>
    </>
  );
}
