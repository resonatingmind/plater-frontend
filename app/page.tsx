"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-wrapper">
      <Navbar />
      <div style={{ paddingTop: "64px" }}>
        <Hero />
      </div>
      {/* <HeroVisual /> */}
      <PainSection />
      <HowItWorks />
      <MetricsSection />
      <FeaturesSection />
      {/* <TestimonialsSection /> */}
      {/* <PricingSection /> */}
      <FAQSection />
      <CTABanner />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav>
      <Link href="/" className="nav-logo">
        <img src="/Text-logo-cropped-transparent.png" alt="TableTab" width={80} height={30} />
      </Link>
      <ul className="nav-links">
        <li>
          <Link href="#how">How it works</Link>
        </li>
        <li>
          <Link href="#features">Features</Link>
        </li>
        <li>
          <Link href="#faq">FAQ</Link>
        </li>
        <li>
          <Link href="#contact">Contact</Link>
        </li>
      </ul>
      <div className="nav-cta">
        <Link href="/auth/login" className="btn-nav-ghost">
          Sign in
        </Link>
        <Link href="/auth/signup" className="btn-nav-primary">
          Get started free →
        </Link>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <div className="hero">
      <div className="hero-bg"></div>

      <div className="hero-badge fade-up">
        <div className="hero-badge-dot"></div>
        Now live in India · UPI native
      </div>

      <h1 className="fade-up fade-up-1">
        Your restaurant deserves
        <br />
        orders without the <em>chaos.</em>
      </h1>

      <p className="hero-sub fade-up fade-up-2">
        TableTab puts a QR code on every table. Customers scan, order, and pay.
        You see it all live — no missed orders, no shouting across the floor.
      </p>

      <div className="hero-actions fade-up fade-up-3">
        <Link href="/auth/signup" className="btn-primary-lg">
          Start for free →
        </Link>
        <Link href="#demo" className="btn-ghost-lg">
          See a live demo
        </Link>
      </div>

      <div className="hero-social-proof fade-up fade-up-4">
        <div className="avatar-stack">
          <div className="avatar" style={{ background: "#C8533A" }}>
            RK
          </div>
          <div className="avatar" style={{ background: "#2D6A4F" }}>
            AM
          </div>
          <div className="avatar" style={{ background: "#131b2e" }}>
            PS
          </div>
          <div className="avatar" style={{ background: "#B07D12" }}>
            VN
          </div>
          <div className="avatar" style={{ background: "#6B6B6B" }}>
            +
          </div>
        </div>
        <span className="proof-text">
          <strong>340+ restaurants</strong> across India are live today
        </span>
      </div>
    </div>
  );
}

function HeroVisual() {
  return (
    <div
      style={{
        background: "var(--surface)",
        padding: "0 2rem 5rem",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div className="hero-visual">
        <div className="mockup-container">
          <div className="mockup-bar">
            <div className="mockup-dot" style={{ background: "#ff5f57" }}></div>
            <div className="mockup-dot" style={{ background: "#febc2e" }}></div>
            <div className="mockup-dot" style={{ background: "#28c840" }}></div>
            <div
              style={{
                flex: 1,
                background: "var(--surface-lowest)",
                borderRadius: "20px",
                height: "22px",
                marginLeft: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.7rem",
                  color: "var(--on-surface-muted)",
                }}
              >
                app.tabletab.in/dashboard
              </span>
            </div>
          </div>
          <div className="dashboard-preview">
            <div className="dash-sidebar">
              <div className="dash-sidebar-logo">
                Table<span>Tab</span>
              </div>
              <div className="sidebar-item active">
                <span className="sidebar-icon">⚡</span> Live orders
              </div>
              <div className="sidebar-item">
                <span className="sidebar-icon">📋</span> Menu
              </div>
              <div className="sidebar-item">
                <span className="sidebar-icon">🪑</span> Tables
              </div>
              <div className="sidebar-item">
                <span className="sidebar-icon">📊</span> Analytics
              </div>
              <div className="sidebar-item">
                <span className="sidebar-icon">🏷</span> Coupons
              </div>
              <div className="sidebar-item">
                <span className="sidebar-icon">⚙️</span> Settings
              </div>
            </div>
            <div className="dash-main">
              <div className="dash-stats">
                <div className="stat-pill">
                  <div className="stat-pill-val accent">₹6,240</div>
                  <div className="stat-pill-label">Today&apos;s revenue</div>
                </div>
                <div className="stat-pill">
                  <div className="stat-pill-val">14</div>
                  <div className="stat-pill-label">Active orders</div>
                </div>
                <div className="stat-pill">
                  <div className="stat-pill-val">10/16</div>
                  <div className="stat-pill-label">Tables occupied</div>
                </div>
                <div className="stat-pill">
                  <div className="stat-pill-val green">17m</div>
                  <div className="stat-pill-label">Avg. prep time</div>
                </div>
              </div>
              <div className="dash-orders">
                <div>
                  <div className="order-col-head">
                    New orders <span className="col-badge">3</span>
                  </div>
                  <div className="mini-order">
                    <div className="mini-order-head">
                      <span className="mini-order-id">#2054 · Table 4</span>
                      <span
                        style={{
                          fontSize: "0.6rem",
                          color: "var(--on-surface-muted)",
                        }}
                      >
                        Just now
                      </span>
                    </div>
                    <div className="mini-order-items">
                      Butter Chicken ×2
                      <br />
                      Naan ×4 · Lassi ×2
                    </div>
                    <div className="mini-btn accept">Accept order</div>
                  </div>
                  <div className="mini-order">
                    <div className="mini-order-head">
                      <span className="mini-order-id">#2053 · Table 9</span>
                      <span
                        style={{
                          fontSize: "0.6rem",
                          color: "var(--on-surface-muted)",
                        }}
                      >
                        1m ago
                      </span>
                    </div>
                    <div className="mini-order-items">
                      Paneer Tikka ×1
                      <br />
                      Dal Makhani ×2
                    </div>
                    <div className="mini-btn accept">Accept order</div>
                  </div>
                </div>
                <div>
                  <div className="order-col-head">
                    Preparing <span className="col-badge yellow">5</span>
                  </div>
                  <div className="mini-order">
                    <div className="mini-order-head">
                      <span className="mini-order-id">#2051 · Table 7</span>
                      <span className="mini-timer warn">12m</span>
                    </div>
                    <div className="mini-order-items">
                      Biryani ×3
                      <br />
                      Raita ×3
                    </div>
                    <div className="mini-btn ready">Mark ready</div>
                  </div>
                  <div className="mini-order">
                    <div className="mini-order-head">
                      <span className="mini-order-id">#2050 · Table 2</span>
                      <span className="mini-timer ok">5m</span>
                    </div>
                    <div className="mini-order-items">
                      Samosa ×4
                      <br />
                      Chai ×2
                    </div>
                    <div className="mini-btn ready">Mark ready</div>
                  </div>
                </div>
                <div>
                  <div className="order-col-head">
                    Ready <span className="col-badge green">2</span>
                  </div>
                  <div className="mini-order">
                    <div className="mini-order-head">
                      <span className="mini-order-id">#2049 · Table 11</span>
                      <span className="mini-timer ok">Done</span>
                    </div>
                    <div className="mini-order-items">
                      Dosa ×2
                      <br />
                      Filter Coffee ×2
                    </div>
                    <div
                      className="mini-btn ready"
                      style={{ background: "#eaf4ef", color: "var(--success)" }}
                    >
                      ✓ Served
                    </div>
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

function PainSection() {
  const painPoints = [
    {
      icon: "🏃",
      title: "Waiters running everywhere",
      desc: "Staff spend half their time taking orders, walking to the kitchen, and walking back. With 10 tables occupied, it's a sprint nobody wins.",
    },
    {
      icon: "📝",
      title: "Handwritten order mistakes",
      desc: '"No onions" becomes "extra onions." Wrong dishes reach wrong tables. Customers leave unhappy and don\'t come back.',
    },
    {
      icon: "⏳",
      title: "Long waits for the bill",
      desc: "Your busiest tables sit idle for 15 minutes waiting to pay. That's one full turn you're losing per table every evening.",
    },
    {
      icon: "📊",
      title: "Zero visibility into what sells",
      desc: "You print what you think sells, waste what doesn't. Without data, your menu is just an expensive guess.",
    },
    {
      icon: "🤙",
      title: "Cash-only payment friction",
      desc: "Customers who want to pay by UPI or card leave frustrated. You lose orders before they're even placed.",
    },
    {
      icon: "😤",
      title: "No way to handle peak hours",
      desc: "During the Friday dinner rush your staff are overwhelmed, mistakes spike, and tables turn slower — exactly when you need to perform best.",
    },
  ];

  return (
    <div className="pain-section">
      <div className="pain-inner">
        <div className="section-tag">The problem</div>
        <h2 className="section-title" style={{ color: "white", maxWidth: "600px" }}>
          Running a restaurant is hard enough
          <br />
          without <em>these</em> daily headaches
        </h2>
        <p className="section-sub">
          Every busy Saturday service, the same chaos repeats. Here&apos;s what
          TableTab eliminates — permanently.
        </p>
        <div className="pain-grid">
          {painPoints.map((point, idx) => (
            <div key={idx} className="pain-card">
              <span className="pain-icon">{point.icon}</span>
              <div className="pain-title">{point.title}</div>
              <div className="pain-desc">{point.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: 1,
      title: "You set up your menu",
      desc: "Add dishes, prices, photos, and categories in our simple editor. Mark items veg/non-veg, set availability, add customizations.",
    },
    {
      num: 2,
      title: "We generate your QR codes",
      desc: "One unique QR per table, auto-generated. Print them, laminate them, stick them on — done. Each QR knows its table number.",
    },
    {
      num: 3,
      title: "Customers scan & order",
      desc: "They open the menu in their browser — no app download. Browse, customize, add to cart, and pay via UPI or card. Done in 2 minutes.",
    },
    {
      num: 4,
      title: "You cook, they enjoy",
      desc: "Orders appear on your dashboard instantly. Accept, prepare, mark ready. Customers get a WhatsApp ping when food is coming.",
    },
  ];

  return (
    <section id="how">
      <div className="section-tag">How it works</div>
      <h2 className="section-title">
        From zero to live in <em>30 minutes</em>
      </h2>
      <p className="section-sub">
        No hardware. No app for customers to download. No IT team required. Just
        a QR code and a browser.
      </p>
      <div className="steps-grid">
        <div className="step-connector"></div>
        {steps.map((step) => (
          <div key={step.num} className="step-card">
            <div className="step-num">{step.num}</div>
            <div className="step-title">{step.title}</div>
            <div className="step-desc">{step.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MetricsSection() {
  const metrics = [
    { num: "3×", label: "Faster table turn compared to paper-based ordering" },
    {
      num: "₹0",
      label: "Hardware cost — works on any smartphone or tablet you already own",
    },
    {
      num: "30m",
      label: "Average onboarding time from signup to first live order",
    },
    {
      num: "99%",
      label:
        "Order accuracy — no more handwriting errors or missed modifications",
    },
  ];

  return (
    <div className="metrics-section">
      <div className="metrics-inner">
        {metrics.map((m, idx) => (
          <div key={idx}>
            <div className="metric-num">
              {m.num.slice(0, -1)}
              <span>{m.num.slice(-1)}</span>
            </div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: "⚡",
      title: "Real-time order dashboard",
      desc: "Every order appears the second payment clears. No refresh needed. Your kitchen and counter stay in perfect sync — powered by live WebSocket connections.",
    },
    {
      icon: "📊",
      title: "Sales analytics that make sense",
      desc: "See your top dishes, peak hours, average order value, and daily revenue in one glance. No spreadsheets, no exports needed.",
    },
    {
      icon: "💳",
      title: "Native UPI + card payments",
      desc: "Powered by Razorpay. UPI, PhonePe, GPay, cards, and wallets all work out of the box. GST invoices generated automatically.",
    },
    {
      icon: "🪑",
      title: "Live table map",
      desc: "See which tables are active, how long they've been occupied, and what they've ordered — all from one floor-plan view.",
    },
    {
      icon: "📱",
      title: "WhatsApp order notifications",
      desc: "Customers get a WhatsApp ping when their order is accepted and when it's ready. No one has to hover near the counter.",
    },
    {
      icon: "🏷",
      title: "Coupons & loyalty rewards",
      desc: "Create discount codes in seconds. Run a loyalty program that keeps regulars coming back — points earned, points redeemed, automatically.",
    },
  ];

  return (
    <section id="features">
      <div className="features-layout">
        <div>
          <div className="section-tag">Built for owners</div>
          <h2 className="section-title">
            Everything your restaurant needs,
            <br />
            <em>nothing</em> it doesn&apos;t
          </h2>
          <div className="features-list">
            {features.map((f, idx) => (
              <div
                key={idx}
                className={`feature-item ${activeFeature === idx ? "active" : ""}`}
                onMouseEnter={() => setActiveFeature(idx)}
              >
                <div className="feature-icon-wrap">{f.icon}</div>
                <div>
                  <div className="feature-text-title">{f.title}</div>
                  <div className="feature-text-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="features-visual">
          <div className="feature-showcase">
            <div className="showcase-header">
              <div
                className="showcase-dot"
                style={{ background: "#ff5f57" }}
              ></div>
              <div
                className="showcase-dot"
                style={{ background: "#febc2e" }}
              ></div>
              <div
                className="showcase-dot"
                style={{ background: "#28c840" }}
              ></div>
              <span
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.7rem",
                  color: "var(--on-surface-muted)",
                  marginLeft: "0.5rem",
                }}
              >
                {activeFeature === 1 ? "Analytics View" : "Live order feed"}
              </span>
            </div>
            <div className="showcase-body">
              {activeFeature === 1 ? <AnalyticsDemo /> : <RealtimeDemo />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RealtimeDemo() {
  return (
    <div className="realtime-demo">
      <div
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.7rem",
          color: "var(--on-surface-muted)",
          marginBottom: "0.25rem",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        Incoming — live
      </div>
      <div className="realtime-row">
        <div className="realtime-dot new"></div>
        <div className="realtime-info">
          <div className="realtime-title">#ORD-2054 · Table 4</div>
          <div className="realtime-sub">Butter Chicken ×2, Naan ×4</div>
        </div>
        <div className="realtime-badge new">New</div>
      </div>
      <div className="realtime-row">
        <div className="realtime-dot prep"></div>
        <div className="realtime-info">
          <div className="realtime-title">#ORD-2051 · Table 7</div>
          <div className="realtime-sub">Biryani ×3, Raita ×3</div>
        </div>
        <div className="realtime-badge prep">Preparing</div>
      </div>
      <div className="realtime-row">
        <div className="realtime-dot ready"></div>
        <div className="realtime-info">
          <div className="realtime-title">#ORD-2049 · Table 11</div>
          <div className="realtime-sub">Dosa ×2, Filter Coffee ×2</div>
        </div>
        <div className="realtime-badge ready">Ready</div>
      </div>
    </div>
  );
}

function AnalyticsDemo() {
  const data = [
    { day: "Mon", val: "₹3.2k", width: "55%" },
    { day: "Tue", val: "₹2.4k", width: "40%" },
    { day: "Wed", val: "₹4.1k", width: "72%" },
    { day: "Thu", val: "₹3.6k", width: "60%" },
    { day: "Fri", val: "₹6.2k", width: "95%" },
  ];
  return (
    <div className="analytics-demo">
      <div
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.7rem",
          color: "var(--on-surface-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        Revenue · this week
      </div>
      <div className="analytics-demo" style={{ marginTop: "0.5rem" }}>
        {data.map((d, i) => (
          <div key={i} className="analytics-bar-row">
            <div className="analytics-day">{d.day}</div>
            <div className="analytics-bar-bg">
              <div className="analytics-bar-fill" style={{ width: d.width }}></div>
            </div>
            <div className="analytics-val">{d.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      stars: "★★★★★",
      quote:
        '"We used to have 3 waiters just for order-taking. Now 1 person manages the floor and the others focus on service. Our table turns are faster and tips are up."',
      name: "Ravi Krishnamurthy",
      role: "Owner, Spice Route — Bangalore",
      init: "RK",
      color: "#C8533A",
    },
    {
      stars: "★★★★★",
      quote:
        '"We went live in one afternoon. The QR codes, the dashboard, the UPI payments — it all just worked. I didn\'t have to call support even once during setup."',
      name: "Anita Menon",
      role: "Owner, Coastal Kitchen — Mumbai",
      init: "AM",
      color: "#2D6A4F",
    },
    {
      stars: "★★★★★",
      quote:
        '"The analytics showed me that Paneer Tikka outsells everything else on Fridays by 3x. I doubled the prep quantity and stopped running out. Pure gold."',
      name: "Priya Sharma",
      role: "Owner, The Dhaba — Pune",
      init: "PS",
      color: "#B07D12",
    },
  ];

  return (
    <section
      id="testimonials"
      style={{
        background: "var(--surface-low)",
        width: "100%",
        maxWidth: "100%",
        padding: "5rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="section-tag">What owners say</div>
        <h2 className="section-title">Restaurants that made the switch</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="t-stars">{t.stars}</div>
              <div className="t-quote">{t.quote}</div>
              <div className="t-person">
                <div className="t-avatar" style={{ background: t.color }}>
                  {t.init}
                </div>
                <div>
                  <div className="t-name">{t.name}</div>
                  <div className="t-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "Forever · up to 1 outlet",
      desc: "Perfect for cloud kitchens and small cafés testing the waters.",
      features: [
        "Up to 10 tables",
        "QR ordering & UPI payments",
        "Live order dashboard",
        "Menu management",
      ],
      missing: ["Analytics dashboard", "WhatsApp notifications", "Coupons & loyalty"],
      btnClass: "ghost",
      btnText: "Get started free",
    },
    {
      name: "Growth",
      price: "₹1,999",
      period: "/month · up to 3 outlets",
      desc: "For restaurants ready to professionalise their entire operation.",
      featured: true,
      features: [
        "Unlimited tables",
        "Everything in Starter",
        "Full analytics dashboard",
        "WhatsApp notifications",
        "Coupons & loyalty program",
        "GST invoice generation",
        "Staff roles & permissions",
      ],
      btnClass: "white",
      btnText: "Start 14-day free trial",
    },
    {
      name: "Scale",
      price: "Custom",
      period: "For chains & franchises",
      desc: "Multi-outlet chains, franchise groups, and hotel F&B operations.",
      features: [
        "Unlimited outlets",
        "Everything in Growth",
        "Dedicated account manager",
        "Custom integrations",
        "SLA-backed uptime",
        "Onboarding & training",
        "White-label option",
      ],
      btnClass: "dark",
      btnText: "Talk to us →",
    },
  ];

  return (
    <section id="pricing">
      <div style={{ textAlign: "center", marginBottom: "0" }}>
        <div className="section-tag" style={{ display: "inline-block" }}>
          Pricing
        </div>
        <h2 className="section-title">
          Simple pricing, <em>no surprises</em>
        </h2>
        <p className="section-sub" style={{ margin: "0 auto" }}>
          Start free. Grow on your terms. No setup fees, no hardware costs, no
          long-term contracts.
        </p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan, idx) => (
          <div key={idx} className={`pricing-card ${plan.featured ? "featured" : ""}`}>
            <div className="plan-name">{plan.name}</div>
            <div className="plan-price" style={plan.featured ? { color: "white" } : {}}>
              {plan.price}
            </div>
            <div className="plan-period">{plan.period}</div>
            <div className="plan-desc">{plan.desc}</div>
            <div className="plan-features">
              {plan.features.map((f, i) => (
                <div key={i} className="plan-feat">
                  <span className="feat-check">✓</span> {f}
                </div>
              ))}
              {plan.missing?.map((f, i) => (
                <div key={i} className="plan-feat">
                  <span className="feat-x">–</span> {f}
                </div>
              ))}
            </div>
            <Link href="/auth/signup" className={`plan-btn ${plan.btnClass}`}>
              {plan.btnText}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Does my customer need to download an app?",
      a: "No app, ever. When a customer scans the QR code, the menu opens directly in their phone browser. They order and pay without creating an account or installing anything.",
    },
    {
      q: "What happens if the internet goes down?",
      a: "Orders that were placed before the outage remain on the dashboard. We recommend keeping a mobile hotspot as backup. We're also building an offline-first mode — coming Q2 2026.",
    },
    {
      q: "Can I still take orders from customers who don't want to use the QR?",
      a: "Absolutely. Your waiter can place orders directly into the dashboard on behalf of any table. The QR and manual ordering work side by side.",
    },
    {
      q: "How does payment settlement work?",
      a: "Payments are processed by Razorpay and settled directly to your linked bank account, typically within T+1 or T+2 working days. TableTab never holds your funds.",
    },
    {
      q: "Is my data secure?",
      a: "Yes. We use Supabase (enterprise Postgres) with row-level security so your restaurant's data is completely isolated. All payments go through Razorpay's PCI-DSS certified infrastructure. We never store card details.",
    },
    {
      q: "Can I use TableTab for takeaway orders too?",
      a: "Yes. You can place a separate QR at your counter or entrance for takeaway orders. Customers specify their name instead of a table number, and you manage it from the same dashboard.",
    },
  ];

  return (
    <section
      id="faq"
      style={{
        background: "var(--surface-low)",
        width: "100%",
        maxWidth: "100%",
        padding: "5rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <div className="section-tag" style={{ display: "inline-block" }}>
          FAQ
        </div>
        <h2 className="section-title">Questions we hear all the time</h2>
      </div>
      <div className="faq-list">
        {faqs.map((faq, idx) => (
          <div key={idx} className={`faq-item ${openIdx === idx ? "active" : ""}`}>
            <div className="faq-q" onClick={() => setOpenIdx(openIdx === idx ? null : idx)}>
              {faq.q}
              <span className="faq-arrow">+</span>
            </div>
            <div className="faq-a">{faq.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <div className="cta-banner" id="contact">
      <h2>
        Your next service starts
        <br />
        without the <em>chaos.</em>
      </h2>
      <p>Join 340+ restaurants across India who&apos;ve made the switch. Setup takes 30 minutes.</p>
      <div className="cta-banner-actions">
        <Link href="/auth/signup" className="btn-cta-accent">
          Get started free →
        </Link>
        <Link href="#demo" className="btn-cta-ghost">
          Book a live demo
        </Link>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            Table<span>Tab</span>
          </div>
          <div className="footer-tagline">
            QR-powered ordering and payments for modern Indian restaurants. No
            hardware. No chaos.
          </div>
        </div>
        <div>
          <div className="footer-col-title">Product</div>
          <div className="footer-links">
            <Link href="#how">How it works</Link>
            <Link href="#features">Features</Link>
            <Link href="#pricing">Pricing</Link>
            <Link href="#">Changelog</Link>
            <Link href="#">Status</Link>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <div className="footer-links">
            <Link href="#">About</Link>
            <Link href="#">Blog</Link>
            <Link href="#">Careers</Link>
            <Link href="#">Press kit</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Legal</div>
          <div className="footer-links">
            <Link href="#">Privacy policy</Link>
            <Link href="#">Terms of service</Link>
            <Link href="#">Refund policy</Link>
            <Link href="#">GST information</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">
          © 2026 TableTab Technologies Pvt. Ltd. · CIN: U74999MH2026PTC000000
        </div>
        <div className="footer-flags">
          🇮🇳 Made in India · Payments by Razorpay · Hosted on Vercel
        </div>
      </div>
    </footer>
  );
}
