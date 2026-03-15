import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const slides = [
  {
    id: '01',
    eyebrow: 'House',
    eyebrowIcon: '🏠',
    titleTop: 'Premium',
    titleEm: 'Villa',
    titleBottom: 'Rentals',
    desc: 'Luxurious fully-furnished villas for short and long-term stays across prime locations in your city.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop',
    price: '₹3,500',
    linkLabel: 'View All Houses',
  },
  {
    id: '02',
    eyebrow: 'Vehicles',
    eyebrowIcon: '🚗',
    titleTop: 'Drive',
    titleEm: 'Your',
    titleBottom: 'Dream',
    desc: 'Economy hatchbacks to premium SUVs — pick the perfect vehicle for every journey, no ownership needed.',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop',
    price: '₹1,500',
    linkLabel: 'Browse Fleet',
  },
  {
    id: '03',
    eyebrow: 'Tech Asset',
    eyebrowIcon: '💻',
    titleTop: 'Work',
    titleEm: 'Smart,',
    titleBottom: 'Not Hard',
    desc: 'MacBooks, drones, cameras — access high-performance tech on demand without the investment cost.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&auto=format&fit=crop',
    price: '₹400',
    linkLabel: 'View Tech',
  },
  {
    id: '04',
    eyebrow: 'Furniture',
    eyebrowIcon: '🪑',
    titleTop: 'Furnish',
    titleEm: 'Any',
    titleBottom: 'Space',
    desc: 'Sofas, beds, dining sets, office furniture — transform any space instantly without long-term commitment.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&auto=format&fit=crop',
    price: '₹60',
    linkLabel: 'Browse Furniture',
  },
  {
    id: '05',
    eyebrow: 'Tools',
    eyebrowIcon: '🔧',
    titleTop: 'Build',
    titleEm: 'Without',
    titleBottom: 'Buying',
    desc: 'Professional drills, saws, concrete mixers — get the right tool for every job without ownership cost.',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1200&auto=format&fit=crop',
    price: '₹50',
    linkLabel: 'View Tools',
  },
  {
    id: '06',
    eyebrow: 'Electronics',
    eyebrowIcon: '📺',
    titleTop: 'Home',
    titleEm: 'Ready',
    titleBottom: 'Always',
    desc: 'ACs, smart TVs, washing machines — fully functional electronics delivered and installed at your doorstep.',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200&auto=format&fit=crop',
    price: '₹70',
    linkLabel: 'View Electronics',
  },
]

const categories = [
  {
    name: 'House',
    sub: '10 assets available',
    badge: 'Explore',
    icon: '🏠',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&auto=format&fit=crop&q=80',
  },
  {
    name: 'Furniture',
    sub: '10 assets',
    badge: 'Explore',
    icon: '🪑',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Tools',
    sub: '10 assets',
    badge: 'Explore',
    icon: '🔧',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Vehicles',
    sub: '10 assets',
    badge: 'Explore',
    icon: '🚗',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Tech Asset',
    sub: '10 assets',
    badge: 'Explore',
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Electronics',
    sub: '10 assets',
    badge: 'Explore',
    icon: '📺',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&auto=format&fit=crop&q=80',
  },
]

const stats = [
  { label: 'Total Assets', value: 60 },
  { label: 'Categories', value: 6 },
  { label: 'Happy Renters', value: 500 },
  { label: 'Satisfaction %', value: 98 },
  { label: 'Hr Support', value: 24 },
]

const marqueeItems = [
  'House Rentals',
  'Vehicle Rentals',
  'Tech Assets',
  'Furniture Rental',
  'Power Tools',
  'Electronics',
  'Verified Owners',
  'Instant Booking',
  'Best Prices',
]

function LandingPage() {
  const rootRef = useRef(null)
  const [progressWidth, setProgressWidth] = useState(0)

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (!el) return

    const navOffset = 92
    const targetTop = el.getBoundingClientRect().top + window.scrollY - navOffset
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' })
  }

  const marqueeTrack = useMemo(() => {
    const repeated = []
    for (let i = 0; i < 4; i += 1) {
      repeated.push(...marqueeItems)
    }
    return repeated
  }, [])

  useEffect(() => {
    const counterEls = rootRef.current?.querySelectorAll('.stat-num[data-target]') || []
    const timers = []

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const el = entry.target
          const target = Number(el.getAttribute('data-target') || 0)
          let current = 0
          const step = target / 60

          const timer = window.setInterval(() => {
            current += step
            if (current >= target) {
              el.textContent = String(target)
              clearInterval(timer)
            } else {
              el.textContent = String(Math.floor(current))
            }
          }, 18)

          timers.push(timer)
          observer.unobserve(el)
        })
      },
      { threshold: 0.5 }
    )

    counterEls.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      timers.forEach((timer) => clearInterval(timer))
    }
  }, [])

  return (
    <div ref={rootRef} className="rwl-page">
      <style>{`
        :root {
          --cream: #F5EFE0;
          --cream2: #EDE4CE;
          --cream3: #E4D8BC;
          --terra: #C4622D;
          --terra-lt: #D97B48;
          --forest: #2D5016;
          --forest-lt: #3D6B20;
          --ink: #1C1A14;
          --ink2: #3A3527;
          --muted: #8A7F68;
          --muted2: #B5A98A;
          --white: #FDFAF4;
        }

        .rwl-page, .rwl-page * { box-sizing: border-box; }
        .rwl-page {
          width: 100%;
          min-height: 100vh;
          background: var(--cream);
          color: var(--ink);
          font-family: 'Outfit', sans-serif;
          overflow-x: hidden;
          position: relative;
        }

        .rwl-page::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9997;
          opacity: 0.5;
        }


        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 22px 64px;
          background: rgba(245, 239, 224, 0.9);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(196, 98, 45, 0.12);
        }

        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 900;
          color: var(--ink);
        }

        .nav-logo span { color: var(--terra); }

        .nav-links {
          display: flex;
          gap: 36px;
          list-style: none;
        }

        .nav-links a {
          color: var(--muted);
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          transition: color 0.3s;
          position: relative;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--terra);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s;
        }

        .nav-links a:hover { color: var(--terra); }
        .nav-links a:hover::after { transform: scaleX(1); }

        .nav-cta {
          background: var(--forest);
          color: var(--cream);
          padding: 10px 26px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 2px;
          box-shadow: 3px 3px 0 var(--forest-lt);
          transition: background 0.3s, transform 0.2s, box-shadow 0.2s;
        }

        .nav-cta:hover {
          background: var(--forest-lt);
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0 var(--forest);
        }

        .hero-swiper {
          width: 100vw;
          height: 100vh;
        }

        .swiper-slide {
          position: relative;
          overflow: hidden;
          background: var(--cream2);
        }

        .slide-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: 100%;
        }

        .slide-left {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 120px 64px 80px;
          position: relative;
          z-index: 2;
          background: var(--cream);
        }

        .slide-left::after {
          content: '';
          position: absolute;
          top: 15%;
          right: 0;
          bottom: 15%;
          width: 1px;
          background: linear-gradient(to bottom, transparent, var(--terra), transparent);
        }

        .slide-right {
          position: relative;
          overflow: hidden;
        }

        .slide-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transform: scale(1.07);
          transition: transform 7s ease;
        }

        .swiper-slide-active .slide-bg { transform: scale(1); }

        .slide-right-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(245, 239, 224, 0.25) 0%, transparent 40%);
        }

        .slide-tag {
          position: absolute;
          bottom: 48px;
          left: 40px;
          background: var(--white);
          border-left: 3px solid var(--terra);
          padding: 16px 24px;
          box-shadow: 8px 8px 32px rgba(28, 26, 20, 0.12);
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s 0.9s, transform 0.6s 0.9s;
        }

        .swiper-slide-active .slide-tag {
          opacity: 1;
          transform: translateY(0);
        }

        .slide-tag-label {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--muted);
        }

        .slide-tag-price {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--terra);
          margin-top: 2px;
        }

        .slide-tag-price span {
          font-size: 13px;
          color: var(--muted);
          font-family: 'Outfit', sans-serif;
        }

        .slide-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--terra);
          font-weight: 600;
          opacity: 0;
          transform: translateX(-20px);
          transition: opacity 0.5s 0.3s, transform 0.5s 0.3s;
          margin-bottom: 20px;
        }

        .swiper-slide-active .slide-eyebrow {
          opacity: 1;
          transform: translateX(0);
        }

        .eyebrow-line {
          width: 32px;
          height: 1px;
          background: var(--terra);
        }

        .slide-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(44px, 5vw, 72px);
          font-weight: 900;
          line-height: 1;
          color: var(--ink);
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s 0.5s, transform 0.7s 0.5s;
          margin-bottom: 20px;
        }

        .swiper-slide-active .slide-title {
          opacity: 1;
          transform: translateY(0);
        }

        .slide-title em {
          font-style: italic;
          color: var(--terra);
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15em;
        }

        .slide-desc {
          font-size: 15px;
          color: var(--muted);
          line-height: 1.8;
          max-width: 380px;
          font-weight: 300;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s 0.7s, transform 0.7s 0.7s;
          margin-bottom: 36px;
        }

        .swiper-slide-active .slide-desc {
          opacity: 1;
          transform: translateY(0);
        }

        .slide-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s 0.85s, transform 0.7s 0.85s;
        }

        .swiper-slide-active .slide-actions {
          opacity: 1;
          transform: translateY(0);
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--terra);
          color: var(--white);
          padding: 14px 32px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 2px;
          box-shadow: 4px 4px 0 var(--ink2);
          transition: transform 0.2s, box-shadow 0.2s, background 0.3s;
        }

        .btn-primary:hover {
          background: var(--terra-lt);
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0 var(--ink2);
        }

        .btn-ghost {
          font-size: 13px;
          color: var(--ink2);
          text-decoration: none;
          font-weight: 500;
          letter-spacing: 1px;
          border-bottom: 1px solid var(--muted2);
          padding-bottom: 2px;
          transition: color 0.3s, border-color 0.3s;
        }

        .btn-ghost:hover {
          color: var(--terra);
          border-color: var(--terra);
        }

        .slide-counter {
          position: absolute;
          bottom: 40px;
          right: 64px;
          font-family: 'Cormorant Garamond', serif;
          font-size: 48px;
          font-style: italic;
          color: rgba(196, 98, 45, 0.07);
          line-height: 1;
          pointer-events: none;
          z-index: 3;
        }

        .swiper-pagination {
          position: absolute !important;
          left: 64px !important;
          bottom: 44px !important;
          width: auto !important;
          display: flex;
          gap: 6px;
          align-items: center;
          z-index: 10;
        }

        .swiper-pagination-bullet {
          width: 24px;
          height: 2px;
          border-radius: 0;
          background: var(--muted2);
          opacity: 1;
          transition: width 0.35s, background 0.35s;
        }

        .swiper-pagination-bullet-active {
          width: 56px;
          background: var(--terra);
        }

        .swiper-nav {
          position: absolute;
          right: 64px;
          bottom: 36px;
          z-index: 10;
          display: flex;
          gap: 8px;
        }

        .s-btn {
          width: 46px;
          height: 46px;
          border: 1.5px solid var(--muted2);
          background: var(--cream);
          color: var(--ink2);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          transition: background 0.3s, border-color 0.3s, color 0.3s, transform 0.2s;
        }

        .s-btn:hover {
          background: var(--terra);
          border-color: var(--terra);
          color: var(--white);
          transform: translateY(-2px);
        }

        .progress-bar {
          position: absolute;
          top: 0;
          left: 0;
          height: 3px;
          background: var(--terra);
          width: ${progressWidth}%;
          z-index: 100;
        }

        .marquee-wrap {
          background: var(--forest);
          padding: 14px 0;
          overflow: hidden;
        }

        .marquee-track {
          display: flex;
          animation: marquee 22s linear infinite;
          width: max-content;
        }

        .marquee-item {
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(245, 239, 224, 0.55);
          white-space: nowrap;
          display: flex;
          align-items: center;
          padding: 0 28px;
        }

        .marquee-sep {
          color: var(--terra-lt);
          margin: 0 6px;
        }

        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .cat-section {
          background: var(--cream2);
          padding: 80px 64px;
        }

        .section-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 48px;
        }

        .section-eyebrow {
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--terra);
          font-weight: 600;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .section-eyebrow::before {
          content: '';
          width: 24px;
          height: 1px;
          background: var(--terra);
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 44px;
          font-weight: 700;
          color: var(--ink);
          line-height: 1.1;
        }

        .section-title em {
          font-style: italic;
          color: var(--terra);
        }

        .see-all {
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--muted);
          text-decoration: none;
          font-weight: 500;
          border-bottom: 1px solid var(--muted2);
          padding-bottom: 2px;
          transition: color 0.3s, border-color 0.3s;
          white-space: nowrap;
        }

        .see-all:hover {
          color: var(--terra);
          border-color: var(--terra);
        }

        .cat-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          grid-template-rows: 260px 220px;
          gap: 16px;
        }

        .cat-card {
          position: relative;
          overflow: hidden;
          border-radius: 4px;
          background: var(--cream3);
        }

        .cat-card:nth-child(1) { grid-row: span 2; }

        .cat-thumb {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.6s ease;
          display: block;
        }

        .cat-card:hover .cat-thumb { transform: scale(1.07); }

        .cat-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(28, 26, 20, 0.82) 0%, rgba(28, 26, 20, 0.25) 50%, rgba(28, 26, 20, 0.05) 100%);
          transition: background 0.4s;
          z-index: 1;
        }

        .cat-card:hover .cat-overlay {
          background: linear-gradient(to top, rgba(28, 26, 20, 0.9) 0%, rgba(196, 98, 45, 0.18) 100%);
        }

        .cat-body {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          z-index: 2;
        }

        .cat-emoji {
          font-size: 20px;
          margin-bottom: 6px;
          display: block;
        }

        .cat-name {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          line-height: 1;
        }

        .cat-card:nth-child(1) .cat-name { font-size: 34px; }

        .cat-sub {
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(245, 239, 224, 0.55);
          margin-top: 4px;
        }

        .cat-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          background: var(--terra);
          color: #fff;
          padding: 5px 12px;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 600;
          border-radius: 2px;
          z-index: 2;
          opacity: 0;
          transform: translateY(-6px);
          transition: opacity 0.3s, transform 0.3s;
        }

        .cat-card:hover .cat-badge {
          opacity: 1;
          transform: translateY(0);
        }

        .stats-section {
          background: var(--terra);
          padding: 48px 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .stats-section::before {
          content: 'RENTWISE';
          position: absolute;
          right: -20px;
          top: 50%;
          transform: translateY(-50%);
          font-family: 'Playfair Display', serif;
          font-size: 120px;
          font-weight: 900;
          color: rgba(245, 239, 224, 0.06);
          letter-spacing: 8px;
          pointer-events: none;
          white-space: nowrap;
        }

        .stat-item { text-align: center; position: relative; z-index: 1; }

        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 52px;
          font-weight: 900;
          color: var(--white);
          line-height: 1;
        }

        .stat-label {
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(253, 250, 244, 0.65);
          margin-top: 6px;
        }

        .stat-divider {
          width: 1px;
          height: 56px;
          background: rgba(253, 250, 244, 0.2);
        }

        .how-section {
          background: var(--white);
          padding: 80px 64px;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-top: 48px;
        }

        .step-card {
          padding: 32px 24px;
          border: 1px solid var(--cream3);
          background: var(--cream);
          border-radius: 2px;
          position: relative;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
        }

        .step-card:hover {
          transform: translateY(-4px);
          box-shadow: 6px 6px 0 var(--terra);
          border-color: var(--terra);
        }

        .step-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 64px;
          font-style: italic;
          color: rgba(196, 98, 45, 0.1);
          line-height: 1;
          position: absolute;
          top: 16px;
          right: 20px;
        }

        .step-icon { font-size: 28px; margin-bottom: 16px; }

        .step-title {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 10px;
        }

        .step-desc {
          font-size: 13px;
          color: var(--muted);
          line-height: 1.7;
        }

        footer {
          background: var(--ink);
          padding: 56px 64px 36px;
        }

        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding-bottom: 40px;
          border-bottom: 1px solid rgba(245, 239, 224, 0.1);
          margin-bottom: 32px;
        }

        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 900;
          color: var(--cream);
        }

        .footer-logo span { color: var(--terra); }

        .footer-tagline {
          font-size: 11px;
          color: rgba(245, 239, 224, 0.35);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 8px;
        }

        .footer-cats { display: flex; gap: 48px; }

        .footer-cat-title {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--terra);
          font-weight: 600;
          margin-bottom: 16px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-links a {
          font-size: 13px;
          color: rgba(245, 239, 224, 0.45);
          text-decoration: none;
          transition: color 0.3s;
        }

        .footer-links a:hover { color: var(--cream); }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-copy {
          font-size: 12px;
          color: rgba(245, 239, 224, 0.25);
          letter-spacing: 1px;
        }

        .footer-badge {
          font-family: 'Cormorant Garamond', serif;
          font-size: 14px;
          font-style: italic;
          color: var(--terra);
        }

        @media (max-width: 1024px) {
          nav { padding: 18px 24px; }
          .hero-swiper { height: auto; min-height: 100vh; }
          .slide-inner { grid-template-columns: 1fr; }
          .slide-left { padding: 120px 24px 36px; }
          .slide-right { min-height: 320px; }
          .slide-left::after { display: none; }
          .swiper-pagination { left: 24px !important; }
          .swiper-nav { right: 24px; }
          .slide-counter { right: 24px; }
          .cat-section, .how-section, footer { padding: 56px 24px; }
          .cat-grid { grid-template-columns: 1fr 1fr; grid-template-rows: auto; }
          .cat-card:nth-child(1) { grid-row: auto; }
          .stats-section { padding: 32px 24px; flex-wrap: wrap; gap: 12px; }
          .stat-divider { display: none; }
          .steps-grid { grid-template-columns: 1fr 1fr; }
          .footer-top, .footer-bottom { flex-direction: column; gap: 20px; }
        }

        @media (max-width: 680px) {
          .nav-links { display: none; }
          .slide-title { font-size: 42px; }
          .slide-actions { flex-direction: column; align-items: flex-start; }
          .section-title { font-size: 32px; }
          .steps-grid { grid-template-columns: 1fr; }
          .cat-grid { grid-template-columns: 1fr; }
          .footer-cats { flex-direction: column; gap: 24px; }
        }
      `}</style>

      <nav>
        <div className="nav-logo">Rent<span>Wise</span>.</div>
        <ul className="nav-links">
          <li><a href="#assets" onClick={(e) => { e.preventDefault(); scrollToSection('assets') }}>Assets</a></li>
          <li><a href="#categories" onClick={(e) => { e.preventDefault(); scrollToSection('categories') }}>Categories</a></li>
          <li><a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works') }}>How It Works</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
        </ul>
        <Link to="/auth" className="nav-cta">List Your Asset</Link>
      </nav>

      <Swiper
        className="hero-swiper"
        modules={[Autoplay, Navigation, Pagination]}
        loop
        speed={900}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={{ nextEl: '.rwl-next', prevEl: '.rwl-prev' }}
        onAutoplayTimeLeft={(_, __, progress) => setProgressWidth((1 - progress) * 100)}
        onSlideChange={() => setProgressWidth(0)}
      >
        <div className="progress-bar" />

        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="slide-inner">
              <div className="slide-left">
                <div className="slide-eyebrow">
                  <span className="eyebrow-line" />
                  {slide.eyebrowIcon} {slide.eyebrow}
                </div>
                <div className="slide-title">
                  {slide.titleTop}
                  <br />
                  <em>{slide.titleEm}</em>
                  <br />
                  {slide.titleBottom}
                </div>
                <div className="slide-desc">{slide.desc}</div>
                <div className="slide-actions">
                  <button type="button" className="btn-primary" onClick={() => scrollToSection('assets')}>Rent Now →</button>
                  <Link to="/login/user" className="btn-ghost">{slide.linkLabel}</Link>
                </div>
              </div>

              <div className="slide-right">
                <div className="slide-bg" style={{ backgroundImage: `url('${slide.image}')` }} />
                <div className="slide-right-overlay" />
                <div className="slide-tag">
                  <div className="slide-tag-label">Starting from</div>
                  <div className="slide-tag-price">{slide.price} <span>/ day</span></div>
                </div>
              </div>
            </div>
            <div className="slide-counter">{slide.id}</div>
          </SwiperSlide>
        ))}

        <div className="swiper-nav">
          <button className="s-btn rwl-prev" type="button" aria-label="Previous slide">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="s-btn rwl-next" type="button" aria-label="Next slide">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </Swiper>

      <section id="assets" className="marquee-wrap">
        <div className="marquee-track">
          {marqueeTrack.map((item, index) => (
            <div className="marquee-item" key={`${item}-${index}`}>
              {item}<span className="marquee-sep">◆</span>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="cat-section">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Explore</div>
            <div className="section-title">Browse by <em>Category</em></div>
          </div>
          <a href="#assets" className="see-all" onClick={(e) => { e.preventDefault(); scrollToSection('assets') }}>View All Assets →</a>
        </div>

        <div className="cat-grid">
          {categories.map((cat) => (
            <div className="cat-card" key={cat.name}>
              <img className="cat-thumb" src={cat.image} alt={cat.name} />
              <div className="cat-overlay" />
              <div className="cat-body">
                <span className="cat-emoji">{cat.icon}</span>
                <div className="cat-name">{cat.name}</div>
                <div className="cat-sub">{cat.sub}</div>
              </div>
              <div className="cat-badge">{cat.badge}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="stats-section">
        {stats.map((stat, index) => (
          <Fragment key={stat.label}>
            <div className="stat-item">
              <div className="stat-num" data-target={stat.value}>0</div>
              <div className="stat-label">{stat.label}</div>
            </div>
            {index < stats.length - 1 ? <div className="stat-divider" /> : null}
          </Fragment>
        ))}
      </div>

      <section id="how-it-works" className="how-section">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Process</div>
            <div className="section-title">How It <em>Works</em></div>
          </div>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">01</div>
            <div className="step-icon">🔍</div>
            <div className="step-title">Browse Assets</div>
            <div className="step-desc">Explore 60+ assets across 6 categories — filter by type, price, and availability.</div>
          </div>
          <div className="step-card">
            <div className="step-num">02</div>
            <div className="step-icon">📋</div>
            <div className="step-title">Choose & Book</div>
            <div className="step-desc">Select your asset, set your rental dates, and confirm your booking instantly.</div>
          </div>
          <div className="step-card">
            <div className="step-num">03</div>
            <div className="step-icon">💳</div>
            <div className="step-title">Pay Securely</div>
            <div className="step-desc">Pay your rent online or via cash — every payment is tracked and recorded.</div>
          </div>
          <div className="step-card">
            <div className="step-num">04</div>
            <div className="step-icon">✅</div>
            <div className="step-title">Enjoy & Return</div>
            <div className="step-desc">Use the asset for your rental period and return it when done. Simple as that.</div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <div>
            <div className="footer-logo">Rent<span>Wise</span>.</div>
            <div className="footer-tagline">Rent Smarter. Live Better.</div>
          </div>
          <div className="footer-cats">
            <div>
              <div className="footer-cat-title">Categories</div>
              <ul className="footer-links">
                <li><a href="#">House</a></li>
                <li><a href="#">Furniture</a></li>
                <li><a href="#">Tools</a></li>
                <li><a href="#">Vehicles</a></li>
                <li><a href="#">Tech Asset</a></li>
                <li><a href="#">Electronics</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-cat-title">Company</div>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">How It Works</a></li>
                <li><a href="#">List Asset</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2025 RentWise Asset Manager. All rights reserved.</div>
          <div className="footer-badge">Rent Smarter, Not Harder.</div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
