import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');`;

const css = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #0a0a0a; color: #f0ede8; min-height: 100vh; }
  :root {
    --gold: #c9a96e;
    --gold-light: #e8d5b0;
    --dark: #0a0a0a;
    --dark-2: #111111;
    --dark-3: #1a1a1a;
    --dark-4: #242424;
    --text: #f0ede8;
    --text-muted: #8a8680;
    --text-dim: #5a5753;
    --border: rgba(201,169,110,0.15);
    --border-strong: rgba(201,169,110,0.35);
    --radius: 4px;
    --radius-lg: 8px;
  }

  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(10,10,10,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    height: 64px;
    display: flex; align-items: center;
    padding: 0 40px;
    gap: 0;
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 300; letter-spacing: 0.12em;
    color: var(--gold-light);
    margin-right: auto;
    cursor: pointer;
  }
  .auth-logo { cursor: pointer; }
  .nav-logo span { color: var(--gold); font-style: italic; }
  .nav-links { display: flex; gap: 0; margin-right: 24px; }
  .nav-link {
    background: none; border: none; color: var(--text-muted);
    font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.06em;
    padding: 8px 16px; cursor: pointer; transition: color 0.2s;
    text-transform: uppercase;
  }
  .nav-link:hover, .nav-link.active { color: var(--gold-light); }
  .nav-btn {
    background: var(--gold); color: #0a0a0a;
    border: none; font-family: 'DM Sans', sans-serif;
    font-size: 12px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 10px 20px;
    cursor: pointer; transition: background 0.2s;
    border-radius: var(--radius);
  }
  .nav-btn:hover { background: var(--gold-light); }

  .page { min-height: 100vh; padding-top: 64px; }

  /* HOME */
  .hero {
    height: calc(100vh - 64px);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1205 40%, #0a0a0a 100%);
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(201,169,110,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,169,110,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .hero-content { position: relative; z-index: 1; max-width: 760px; padding: 0 24px; }
  .hero-tag {
    display: inline-block;
    font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--gold); border: 1px solid var(--border-strong);
    padding: 6px 16px; margin-bottom: 32px;
    border-radius: 2px;
  }
  .hero-h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(48px, 7vw, 80px); font-weight: 300; line-height: 1.05;
    color: var(--text); margin-bottom: 24px; letter-spacing: -0.01em;
  }
  .hero-h1 em { font-style: italic; color: var(--gold-light); }
  .hero-sub {
    font-size: 16px; color: var(--text-muted); line-height: 1.6;
    margin-bottom: 40px; font-weight: 300;
  }
  .hero-ctas { display: flex; gap: 16px; justify-content: center; }
  .btn-primary {
    background: var(--gold); color: #0a0a0a;
    border: none; font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500; letter-spacing: 0.08em;
    text-transform: uppercase; padding: 14px 32px;
    cursor: pointer; transition: all 0.2s; border-radius: var(--radius);
  }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); }
  .btn-outline {
    background: transparent; color: var(--gold);
    border: 1px solid var(--border-strong);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500; letter-spacing: 0.08em;
    text-transform: uppercase; padding: 14px 32px;
    cursor: pointer; transition: all 0.2s; border-radius: var(--radius);
  }
  .btn-outline:hover { background: rgba(201,169,110,0.08); transform: translateY(-1px); }

  .stats-bar {
    background: var(--dark-3);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 32px 40px;
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 0;
  }
  .stat-item {
    text-align: center;
    padding: 0 24px;
    border-right: 1px solid var(--border);
  }
  .stat-item:last-child { border-right: none; }
  .stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 36px; font-weight: 400; color: var(--gold-light);
    line-height: 1;
  }
  .stat-label {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em;
    color: var(--text-muted); margin-top: 6px;
  }

  .section { padding: 80px 40px; max-width: 1280px; margin: 0 auto; }
  .section-tag {
    font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 16px;
  }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(28px, 4vw, 44px); font-weight: 300;
    color: var(--text); margin-bottom: 12px; line-height: 1.15;
  }
  .section-sub {
    font-size: 15px; color: var(--text-muted); font-weight: 300;
    max-width: 480px; line-height: 1.6;
  }
  .section-header { margin-bottom: 48px; }

  /* PROPERTY CARDS */
  .listings-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 24px;
  }
  .prop-card {
    background: var(--dark-2);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s;
  }
  .prop-card:hover {
    border-color: var(--border-strong);
    transform: translateY(-3px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.4);
  }
  .prop-img {
    position: relative; height: 220px; overflow: hidden;
    background: var(--dark-3);
  }
  .prop-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
  .prop-card:hover .prop-img img { transform: scale(1.04); }
  .vr-badge {
    position: absolute; top: 12px; left: 12px;
    background: rgba(10,10,10,0.85);
    border: 1px solid var(--border-strong);
    color: var(--gold); font-size: 10px; letter-spacing: 0.12em;
    text-transform: uppercase; padding: 5px 10px;
    border-radius: 2px; display: flex; align-items: center; gap: 6px;
  }
  .vr-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
  .price-badge {
    position: absolute; bottom: 12px; right: 12px;
    background: var(--gold); color: #0a0a0a;
    font-size: 15px; font-weight: 500;
    padding: 6px 12px; border-radius: var(--radius);
    font-family: 'Cormorant Garamond', serif; letter-spacing: 0.02em;
  }
  .prop-body { padding: 20px; }
  .prop-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-weight: 400; color: var(--text);
    margin-bottom: 4px; line-height: 1.2;
  }
  .prop-loc {
    font-size: 13px; color: var(--text-muted); margin-bottom: 16px;
  }
  .prop-specs {
    display: flex; gap: 20px;
    padding-top: 16px; border-top: 1px solid var(--border);
  }
  .spec { font-size: 13px; color: var(--text-muted); }
  .spec strong { color: var(--text); font-weight: 500; margin-right: 4px; }

  /* PROPERTY DETAIL */
  .detail-page { padding: 80px 0 0; }
  .detail-hero {
    height: 60vh; position: relative; overflow: hidden;
    background: var(--dark-2);
  }
  .detail-hero img { width: 100%; height: 100%; object-fit: cover; }
  .detail-hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 60%);
  }
  .detail-hero-content {
    position: absolute; bottom: 40px; left: 40px; right: 40px;
  }
  .detail-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 40px; font-weight: 300; color: var(--gold-light);
  }
  .detail-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(28px, 4vw, 48px); font-weight: 300;
    color: var(--text); line-height: 1.1;
  }
  .detail-body { max-width: 1280px; margin: 0 auto; padding: 48px 40px; }
  .detail-grid { display: grid; grid-template-columns: 1fr 380px; gap: 48px; align-items: start; }
  .vr-frame {
    width: 100%; aspect-ratio: 16/9;
    border-radius: var(--radius-lg);
    overflow: hidden;
    background: var(--dark-3);
    border: 1px solid var(--border);
    position: relative;
    display: flex; align-items: center; justify-content: center;
  }
  .vr-placeholder {
    text-align: center;
  }
  .vr-icon {
    font-family: 'Cormorant Garamond', serif;
    font-size: 48px; color: var(--gold); margin-bottom: 12px;
  }
  .vr-label { font-size: 13px; color: var(--text-muted); letter-spacing: 0.08em; }
  .vr-sub { font-size: 11px; color: var(--text-dim); margin-top: 8px; }
  .vr-scan-btn {
    margin-top: 20px;
    background: var(--gold); color: #0a0a0a;
    border: none; padding: 12px 24px;
    font-size: 12px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; cursor: pointer;
    border-radius: var(--radius); transition: background 0.2s;
  }
  .vr-scan-btn:hover { background: var(--gold-light); }
  .detail-specs-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 1px;
    background: var(--border); border: 1px solid var(--border);
    border-radius: var(--radius-lg); overflow: hidden; margin: 32px 0;
  }
  .detail-spec-item {
    background: var(--dark-2); padding: 16px 20px;
  }
  .detail-spec-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); }
  .detail-spec-value { font-size: 18px; font-weight: 300; color: var(--text); margin-top: 4px; font-family: 'Cormorant Garamond', serif; }
  .desc-text { font-size: 15px; color: var(--text-muted); line-height: 1.75; font-weight: 300; }

  .contact-card {
    background: var(--dark-2);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 24px; position: sticky; top: 88px;
  }
  .agent-avatar {
    width: 52px; height: 52px; border-radius: 50%;
    background: var(--dark-4);
    border: 1px solid var(--border-strong);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; color: var(--gold); margin-bottom: 12px;
  }
  .agent-name { font-size: 16px; font-weight: 400; color: var(--text); }
  .agent-role { font-size: 12px; color: var(--text-muted); margin-top: 2px; letter-spacing: 0.06em; }
  .contact-btn {
    width: 100%; margin-top: 16px;
    background: var(--gold); color: #0a0a0a;
    border: none; padding: 13px;
    font-family: 'DM Sans', sans-serif; font-size: 12px;
    font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; border-radius: var(--radius); transition: background 0.2s;
  }
  .contact-btn:hover { background: var(--gold-light); }
  .contact-btn-outline {
    width: 100%; margin-top: 10px;
    background: transparent; color: var(--gold);
    border: 1px solid var(--border-strong); padding: 13px;
    font-family: 'DM Sans', sans-serif; font-size: 12px;
    font-weight: 400; letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; border-radius: var(--radius); transition: all 0.2s;
  }
  .contact-btn-outline:hover { background: rgba(201,169,110,0.08); }

  /* LISTINGS PAGE */
  .listings-page { max-width: 1280px; margin: 0 auto; padding: 40px; }
  .listings-header { margin-bottom: 40px; }
  .filter-bar {
    display: flex; gap: 12px; flex-wrap: wrap;
    margin-top: 24px; margin-bottom: 32px;
    padding-bottom: 24px; border-bottom: 1px solid var(--border);
  }
  .filter-select {
    background: var(--dark-2); border: 1px solid var(--border);
    color: var(--text-muted); padding: 10px 16px;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    border-radius: var(--radius); cursor: pointer;
    transition: border-color 0.2s; outline: none;
    min-width: 140px;
  }
  .filter-select:hover, .filter-select:focus { border-color: var(--border-strong); color: var(--text); }
  .filter-input {
    background: var(--dark-2); border: 1px solid var(--border);
    color: var(--text); padding: 10px 16px;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    border-radius: var(--radius); outline: none; flex: 1; min-width: 200px;
    transition: border-color 0.2s;
  }
  .filter-input::placeholder { color: var(--text-dim); }
  .filter-input:focus { border-color: var(--border-strong); }

  /* BOOKING */
  .booking-page { max-width: 820px; margin: 0 auto; padding: 60px 40px; }
  .form-section { margin-bottom: 40px; }
  .form-label {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em;
    color: var(--text-muted); margin-bottom: 8px; display: block;
  }
  .form-input {
    width: 100%; background: var(--dark-2);
    border: 1px solid var(--border); color: var(--text);
    padding: 13px 16px; font-family: 'DM Sans', sans-serif; font-size: 14px;
    border-radius: var(--radius); outline: none; transition: border-color 0.2s;
  }
  .form-input:focus { border-color: var(--border-strong); }
  .form-input::placeholder { color: var(--text-dim); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  .form-group { margin-bottom: 20px; }
  .time-slots {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
    margin-top: 8px;
  }
  .time-slot {
    background: var(--dark-2); border: 1px solid var(--border);
    color: var(--text-muted); padding: 10px;
    text-align: center; font-size: 13px; cursor: pointer;
    border-radius: var(--radius); transition: all 0.15s;
  }
  .time-slot:hover { border-color: var(--border-strong); color: var(--text); }
  .time-slot.selected {
    background: rgba(201,169,110,0.12);
    border-color: var(--gold); color: var(--gold);
  }
  .time-slot.unavailable {
    opacity: 0.3; cursor: not-allowed;
    text-decoration: line-through;
  }
  .cal-grid {
    display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px;
    margin-top: 12px;
  }
  .cal-day {
    aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
    font-size: 13px; border-radius: var(--radius); cursor: pointer;
    transition: all 0.15s; border: 1px solid transparent;
  }
  .cal-day:hover:not(.inactive) { border-color: var(--border-strong); color: var(--gold); }
  .cal-day.selected { background: var(--gold); color: #0a0a0a; font-weight: 500; }
  .cal-day.inactive { color: var(--text-dim); cursor: default; }
  .cal-day.today { border-color: var(--border-strong); color: var(--gold-light); }
  .cal-header { text-align: center; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); padding: 4px; }

  /* CONFIRMATION */
  .confirm-page { max-width: 560px; margin: 0 auto; padding: 80px 40px; text-align: center; }
  .confirm-icon {
    width: 72px; height: 72px; border-radius: 50%;
    border: 2px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 32px;
    font-size: 28px;
  }

  /* SUBSCRIPTION */
  .sub-page { max-width: 1080px; margin: 0 auto; padding: 60px 40px; }
  .plan-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px; }
  .plan-card {
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 32px 28px;
    transition: all 0.2s; position: relative;
  }
  .plan-card:hover { border-color: var(--border-strong); }
  .plan-card.featured {
    border-color: var(--gold);
    background: rgba(201,169,110,0.04);
  }
  .plan-badge {
    position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
    background: var(--gold); color: #0a0a0a;
    font-size: 10px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 4px 14px;
    border-radius: 20px;
  }
  .plan-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 400; color: var(--text); margin-bottom: 4px;
  }
  .plan-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 42px; font-weight: 300; color: var(--gold-light); line-height: 1;
  }
  .plan-period { font-size: 13px; color: var(--text-dim); }
  .plan-features { margin: 24px 0; }
  .plan-feature {
    display: flex; align-items: center; gap: 10px;
    font-size: 14px; color: var(--text-muted); padding: 8px 0;
    border-bottom: 1px solid var(--border);
  }
  .plan-feature:last-child { border-bottom: none; }
  .check { color: var(--gold); font-size: 14px; }
  .current-plan-bar {
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 24px 28px;
    margin-bottom: 40px;
    display: flex; align-items: center; gap: 24px;
  }
  .usage-bar-wrap { flex: 1; }
  .usage-label { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; display: flex; justify-content: space-between; }
  .usage-track { height: 4px; background: var(--dark-4); border-radius: 2px; overflow: hidden; }
  .usage-fill { height: 100%; background: var(--gold); border-radius: 2px; }

  /* DASHBOARD */
  .dash-page { max-width: 1280px; margin: 0 auto; padding: 40px; }
  .dash-top { display: flex; align-items: center; gap: 20px; margin-bottom: 40px; }
  .dash-metrics {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
    margin-bottom: 40px;
  }
  .metric-card {
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 20px 24px;
  }
  .metric-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); margin-bottom: 8px; }
  .metric-val {
    font-family: 'Cormorant Garamond', serif;
    font-size: 34px; font-weight: 300; color: var(--gold-light); line-height: 1;
  }
  .metric-change { font-size: 12px; color: #4caf82; margin-top: 4px; }
  .listings-table {
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); overflow: hidden;
  }
  .table-header {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 120px;
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--text-dim);
  }
  .table-row {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 120px;
    padding: 16px 20px; border-bottom: 1px solid var(--border);
    align-items: center; transition: background 0.15s;
  }
  .table-row:hover { background: rgba(255,255,255,0.02); }
  .table-row:last-child { border-bottom: none; }
  .table-prop-name { font-size: 14px; color: var(--text); font-weight: 400; }
  .table-prop-loc { font-size: 12px; color: var(--text-dim); margin-top: 2px; }
  .table-cell { font-size: 14px; color: var(--text-muted); }
  .status-badge {
    display: inline-block; font-size: 11px; letter-spacing: 0.06em;
    text-transform: uppercase; padding: 4px 10px; border-radius: 2px;
  }
  .status-active { background: rgba(76,175,130,0.12); color: #4caf82; }
  .status-pending { background: rgba(201,169,110,0.12); color: var(--gold); }
  .row-actions { display: flex; gap: 8px; }
  .row-btn {
    background: none; border: 1px solid var(--border);
    color: var(--text-muted); font-size: 11px;
    padding: 5px 10px; cursor: pointer;
    border-radius: var(--radius); transition: all 0.15s;
  }
  .row-btn:hover { border-color: var(--border-strong); color: var(--gold); }

  .back-btn {
    background: none; border: none; color: var(--text-muted);
    font-size: 13px; cursor: pointer; padding: 0;
    display: flex; align-items: center; gap: 8px;
    margin-bottom: 32px; transition: color 0.2s; letter-spacing: 0.04em;
  }
  .back-btn:hover { color: var(--gold); }

  .divider { height: 1px; background: var(--border); margin: 40px 0; }

  .tabs { display: flex; gap: 0; margin-bottom: 40px; border-bottom: 1px solid var(--border); }
  .tab {
    background: none; border: none; color: var(--text-dim);
    font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.06em;
    text-transform: uppercase; padding: 12px 20px; cursor: pointer;
    transition: all 0.2s; border-bottom: 2px solid transparent; margin-bottom: -1px;
  }
  .tab:hover { color: var(--text-muted); }
  .tab.active { color: var(--gold); border-bottom-color: var(--gold); }

  .footer {
    border-top: 1px solid var(--border);
    padding: 40px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .footer-brand {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px; font-weight: 300; color: var(--text-muted);
  }
  .footer-text { font-size: 12px; color: var(--text-dim); }

  .tag-vr {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(201,169,110,0.08); border: 1px solid var(--border);
    color: var(--gold); font-size: 11px; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 4px 10px; border-radius: 2px;
    margin-bottom: 16px;
  }

  .feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 48px; }
  .feature-card {
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 28px;
    transition: border-color 0.2s;
  }
  .feature-card:hover { border-color: var(--border-strong); }
  .feature-icon {
    font-family: 'Cormorant Garamond', serif;
    font-size: 32px; color: var(--gold); margin-bottom: 12px;
  }
  .feature-title { font-size: 16px; font-weight: 500; color: var(--text); margin-bottom: 8px; }
  .feature-desc { font-size: 14px; color: var(--text-muted); line-height: 1.6; font-weight: 300; }

  @media (max-width: 768px) {
    .nav { padding: 0 20px; }
    .nav-links { display: none; }
    .section { padding: 48px 20px; }
    .stats-bar { grid-template-columns: repeat(2, 1fr); padding: 24px 20px; }
    .stat-item:nth-child(2) { border-right: none; }
    .listings-grid { grid-template-columns: 1fr; }
    .detail-grid { grid-template-columns: 1fr; }
    .plan-cards { grid-template-columns: 1fr; }
    .dash-metrics { grid-template-columns: repeat(2, 1fr); }
    .feature-grid { grid-template-columns: 1fr; }
    .hero-ctas { flex-direction: column; align-items: center; }
    .form-row { grid-template-columns: 1fr; }
    .time-slots { grid-template-columns: repeat(3, 1fr); }
    .table-header { display: none; }
    .table-row { grid-template-columns: 1fr 1fr; gap: 8px; }
    .booking-page, .sub-page, .dash-page, .listings-page { padding: 40px 20px; }
  }
`;

const PROPERTIES = [
  {
    id: 1,
    title: "Penthouse Kolonaki",
    location: "Kolonaki, Athens",
    price: "€1,850,000",
    beds: 4, baths: 3, area: 280,
    type: "Penthouse",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    img2: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    agent: "Nikos Papadopoulos",
    agentInitials: "NP",
    desc: "A magnificent penthouse occupying the entire top floor of a trophy building in the heart of Kolonaki. Floor-to-ceiling glazing frames sweeping views of the Acropolis and Lycabettus Hill. The residence features hand-finished marble throughout, a chef's kitchen by Boffi, and a private roof terrace of 80 sqm with a plunge pool.",
    vrUrl: "https://my.matterport.com/show/?m=SxQL3iGyoDo",
    features: ["Acropolis View", "Private Terrace", "Concierge", "Parking"]
  },
  {
    id: 2,
    title: "Villa Vouliagmeni",
    location: "Vouliagmeni, Athens Riviera",
    price: "€4,200,000",
    beds: 5, baths: 4, area: 520,
    type: "Villa",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    img2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    agent: "Elena Christodoulou",
    agentInitials: "EC",
    desc: "An architectural masterpiece positioned on the first seafront line with direct beach access. The villa was designed by a Pritzker Prize-winning architect and blends seamlessly with the Mediterranean landscape. Private dock, infinity pool, and 1,200 sqm of landscaped gardens.",
    vrUrl: "https://my.matterport.com/show/?m=SxQL3iGyoDo",
    features: ["Seafront", "Private Beach", "Infinity Pool", "Boat Dock"]
  },
  {
    id: 3,
    title: "Loft Psyrri",
    location: "Psyrri, Athens",
    price: "€520,000",
    beds: 2, baths: 2, area: 145,
    type: "Loft",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    img2: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    agent: "Dimitris Alexiou",
    agentInitials: "DA",
    desc: "A converted 19th-century warehouse loft in the vibrant neighbourhood of Psyrri. Original brick walls, exposed iron beams and polished concrete floors meet contemporary design. Located steps from the city's most dynamic gallery and restaurant scene.",
    vrUrl: "https://my.matterport.com/show/?m=SxQL3iGyoDo",
    features: ["Industrial Design", "Gallery District", "High Ceilings", "Rooftop Access"]
  },
  {
    id: 4,
    title: "Residence Glyfada",
    location: "Glyfada, South Athens",
    price: "€980,000",
    beds: 3, baths: 2, area: 195,
    type: "Apartment",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    img2: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80",
    agent: "Maria Stavrou",
    agentInitials: "MS",
    desc: "A newly completed luxury residence in Glyfada, Athens' most coveted coastal suburb. The property features state-of-the-art home automation, a private sea-view terrace, and access to a residents-only pool and concierge service.",
    vrUrl: "https://my.matterport.com/show/?m=SxQL3iGyoDo",
    features: ["Sea View", "Smart Home", "Pool Access", "Concierge"]
  },
  {
    id: 5,
    title: "Estate Ekali",
    location: "Ekali, North Athens",
    price: "€2,600,000",
    beds: 6, baths: 5, area: 680,
    type: "Villa",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    img2: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    agent: "Konstantinos Georgiou",
    agentInitials: "KG",
    desc: "A stately estate on 4,000 sqm of pine-forested land in the exclusive enclave of Ekali. Six bedrooms, a wine cellar, home cinema, tennis court and a heated outdoor pool. Complete privacy, 30 minutes from the city centre.",
    vrUrl: "https://my.matterport.com/show/?m=SxQL3iGyoDo",
    features: ["Forest Setting", "Tennis Court", "Wine Cellar", "Heated Pool"]
  },
  {
    id: 6,
    title: "Maisonette Kifisia",
    location: "Kifisia, North Athens",
    price: "€740,000",
    beds: 3, baths: 2, area: 165,
    type: "Maisonette",
    img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80",
    img2: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    agent: "Nikos Papadopoulos",
    agentInitials: "NP",
    desc: "A refined two-storey maisonette in one of Kifisia's most sought-after streets, moments from the central square. Period architectural details have been meticulously preserved while all systems are fully modernised. Private garden of 90 sqm.",
    vrUrl: "https://my.matterport.com/show/?m=SxQL3iGyoDo",
    features: ["Private Garden", "Period Details", "Central Location", "Renovated"]
  }
];

const REALTOR_LISTINGS = [
  { id: 1, title: "Penthouse Kolonaki", location: "Kolonaki, Athens", price: "€1,850,000", status: "active", views: 847, inquiries: 12, vrStatus: "live" },
  { id: 6, title: "Maisonette Kifisia", location: "Kifisia, North Athens", price: "€740,000", status: "active", views: 523, inquiries: 7, vrStatus: "live" },
  { id: 7, title: "Apartment Marousi", location: "Marousi, Athens", price: "€390,000", status: "pending", views: 91, inquiries: 2, vrStatus: "processing" },
];



function HomePage({ setPage }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-tag">● Virtual Reality Real Estate — Athens & Beyond</div>
          <h1 className="hero-h1">
            Every home.<br /><em>Toured in full immersion.</em>
          </h1>
          <p className="hero-sub">
            The first Greek real estate platform where every listing is required to include a certified 3D VR tour. Discover properties in complete spatial clarity — no surprises.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => setPage("listings")}>Explore Listings</button>
            <button className="btn-outline" onClick={() => setPage("booking")}>Book a VR Scan</button>
          </div>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item"><div className="stat-num">340+</div><div className="stat-label">VR Listings Active</div></div>
        <div className="stat-item"><div className="stat-num">127</div><div className="stat-label">Verified Realtors</div></div>
        <div className="stat-item"><div className="stat-num">3×</div><div className="stat-label">Faster Sales Average</div></div>
        <div className="stat-item"><div className="stat-num">98%</div><div className="stat-label">Buyer Satisfaction</div></div>
      </div>

      <div className="section">
        <div className="section-header">
          <div className="section-tag">Featured Properties</div>
          <h2 className="section-title">Exceptional homes,<br />experienced in three dimensions</h2>
          <p className="section-sub">Each property on VRestate Greece includes a complete Matterport 3D virtual tour as standard.</p>
        </div>
        <div className="listings-grid">
          {PROPERTIES.slice(0, 3).map(p => <PropertyCard key={p.id} property={p} setPage={setPage} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button className="btn-outline" onClick={() => setPage("listings")}>View All Listings</button>
        </div>
      </div>

      <div style={{ background: "var(--dark-3)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="section">
          <div className="section-header">
            <div className="section-tag">For Realtors</div>
            <h2 className="section-title">List smarter.<br />Sell faster.</h2>
            <p className="section-sub">Everything a modern real estate professional needs — in one platform.</p>
          </div>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">◎</div>
              <div className="feature-title">3D VR Scanning Service</div>
              <div className="feature-desc">Book a professional Matterport scanning appointment for any property. Our certified operators cover all of Attica and the islands.</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">◈</div>
              <div className="feature-title">Portfolio Management</div>
              <div className="feature-desc">Manage all your listed properties, track views, inquiries and VR tour performance from a single, elegant dashboard.</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">◆</div>
              <div className="feature-title">Subscription Plans</div>
              <div className="feature-desc">Flexible monthly plans for independent agents and large agencies. No hidden fees. Cancel anytime.</div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-brand">VRestate Greece</div>
        <div className="footer-text">© 2025 · 360 Points of View · Athens, Greece</div>
        <div className="footer-text">All listings include verified VR tours</div>
      </footer>
    </div>
  );
}

function PropertyCard({ property, setPage }) {
  return (
    <div className="prop-card" onClick={() => setPage({ name: "detail", id: property.id })}>
      <div className="prop-img">
        <img src={property.img} alt={property.title} loading="lazy" />
        <div className="vr-badge"><span className="vr-dot" />VR Tour Live</div>
        <div className="price-badge">{property.price}</div>
      </div>
      <div className="prop-body">
        <div className="prop-title">{property.title}</div>
        <div className="prop-loc">📍 {property.location}</div>
        <div className="prop-specs">
          <div className="spec"><strong>{property.beds}</strong>Beds</div>
          <div className="spec"><strong>{property.baths}</strong>Baths</div>
          <div className="spec"><strong>{property.area}</strong>m²</div>
          <div className="spec"><strong>{property.type}</strong></div>
        </div>
      </div>
    </div>
  );
}

function ListingsPage({ setPage }) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const filtered = PROPERTIES.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || p.type.toLowerCase() === typeFilter;
    return matchSearch && matchType;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, ""));
    if (sortBy === "price-desc") return parseInt(b.price.replace(/\D/g, "")) - parseInt(a.price.replace(/\D/g, ""));
    if (sortBy === "area") return b.area - a.area;
    return 0;
  });

  return (
    <div className="page">
      <div className="listings-page">
        <div className="listings-header">
          <div className="section-tag">All Properties</div>
          <h1 className="section-title">Browse VR Listings</h1>
          <p style={{ fontSize: 15, color: "var(--text-muted)", marginTop: 8, fontWeight: 300 }}>Every listing includes a mandatory live 3D virtual tour.</p>
        </div>
        <div className="filter-bar">
          <input
            className="filter-input"
            placeholder="Search by name or location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="all">All Types</option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="penthouse">Penthouse</option>
            <option value="loft">Loft</option>
            <option value="maisonette">Maisonette</option>
          </select>
          <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="area">Largest First</option>
          </select>
        </div>
        <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 24 }}>
          {filtered.length} properties found — all with live VR tours
        </div>
        <div className="listings-grid">
          {filtered.map(p => <PropertyCard key={p.id} property={p} setPage={setPage} />)}
        </div>
      </div>
    </div>
  );
}

function DetailPage({ propertyId, setPage }) {
  const property = PROPERTIES.find(p => p.id === propertyId);
  if (!property) return null;

  return (
    <div className="page detail-page">
      <div className="detail-hero">
        <img src={property.img} alt={property.title} />
        <div className="detail-hero-overlay" />
        <div className="detail-hero-content">
          <div className="tag-vr"><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", display: "inline-block" }} /> VR Tour Available</div>
          <div className="detail-price">{property.price}</div>
          <h1 className="detail-title">{property.title}</h1>
          <div style={{ fontSize: 15, color: "var(--text-muted)", marginTop: 8 }}>📍 {property.location}</div>
        </div>
      </div>

      <div className="detail-body">
        <button className="back-btn" onClick={() => setPage("listings")}>← Back to Listings</button>
        <div className="detail-grid">
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 300, color: "var(--text)", marginBottom: 24 }}>
              Immersive Virtual Tour
            </h2>
            <div className="vr-frame">
              <iframe
                src={property.vrUrl}
                style={{ width: "100%", height: "100%", border: "none" }}
                allowFullScreen
                title="VR Tour"
                onError={() => {}}
              />
            </div>
            <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 10, textAlign: "right" }}>
              Powered by Matterport 3D · Use mouse or touch to navigate
            </div>

            <div className="divider" />

            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 300, color: "var(--text)", marginBottom: 16 }}>
              Property Description
            </h2>
            <p className="desc-text">{property.desc}</p>

            <div className="detail-specs-grid" style={{ marginTop: 32 }}>
              <div className="detail-spec-item">
                <div className="detail-spec-label">Bedrooms</div>
                <div className="detail-spec-value">{property.beds}</div>
              </div>
              <div className="detail-spec-item">
                <div className="detail-spec-label">Bathrooms</div>
                <div className="detail-spec-value">{property.baths}</div>
              </div>
              <div className="detail-spec-item">
                <div className="detail-spec-label">Total Area</div>
                <div className="detail-spec-value">{property.area} m²</div>
              </div>
              <div className="detail-spec-item">
                <div className="detail-spec-label">Property Type</div>
                <div className="detail-spec-value">{property.type}</div>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-dim)", marginBottom: 12 }}>Key Features</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {property.features.map(f => (
                  <span key={f} style={{ background: "var(--dark-3)", border: "1px solid var(--border)", color: "var(--text-muted)", fontSize: 12, padding: "6px 14px", borderRadius: "var(--radius)" }}>{f}</span>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 32 }}>
              <img src={property.img2} alt={property.title + " interior"} style={{ width: "100%", borderRadius: "var(--radius-lg)", height: 280, objectFit: "cover" }} />
            </div>
          </div>

          <div>
            <div className="contact-card">
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-dim)", marginBottom: 16 }}>Listed by</div>
              <div className="agent-avatar">{property.agentInitials}</div>
              <div className="agent-name">{property.agent}</div>
              <div className="agent-role">Certified VRestate Agent</div>
              <div className="divider" style={{ margin: "16px 0" }} />
              <button className="contact-btn">Request Information</button>
              <button className="contact-btn-outline">Schedule Viewing</button>
              <div style={{ marginTop: 20, padding: "16px", background: "var(--dark-3)", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 6 }}>VR Tour Stats</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.8 }}>
                  <div>847 virtual tours conducted</div>
                  <div>4.2 min avg session time</div>
                  <div>12 inquiry requests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
const UNAVAILABLE = ["10:00", "14:00"];

function BookingPage({ setPage }) {
  const [step, setStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", notes: "" });

  const today = new Date();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const startDow = (monthStart.getDay() + 6) % 7;
  const calDays = [];
  for (let i = 0; i < startDow; i++) calDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calDays.push(i);

  const monthName = today.toLocaleString("en-GB", { month: "long", year: "numeric" });

  const handleSubmit = () => {
    if (selectedDay && selectedTime && form.name && form.email) {
      setPage("booking-confirm");
    }
  };

  return (
    <div className="page">
      <div className="booking-page">
        <button className="back-btn" onClick={() => setPage("home")}>← Back</button>
        <div className="section-tag">Realtor Services</div>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Book a VR Scan</h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)", fontWeight: 300, marginBottom: 40 }}>
          Schedule a professional Matterport 3D scanning appointment for your property.
        </p>

        <div className="tabs">
          <button className={`tab ${step >= 1 ? "active" : ""}`} onClick={() => setStep(1)}>1. Date & Time</button>
          <button className={`tab ${step >= 2 ? "active" : ""}`} onClick={() => step >= 2 && setStep(2)}>2. Property Details</button>
          <button className={`tab ${step >= 3 ? "active" : ""}`} onClick={() => step >= 3 && setStep(3)}>3. Contact Info</button>
        </div>

        {step === 1 && (
          <div>
            <div className="form-section">
              <div style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 400, marginBottom: 20, letterSpacing: "0.02em" }}>{monthName}</div>
              <div className="cal-grid">
                {DAYS.map(d => <div key={d} className="cal-header">{d}</div>)}
                {calDays.map((d, i) => (
                  <div
                    key={i}
                    className={`cal-day ${!d ? "inactive" : ""} ${d === today.getDate() ? "today" : ""} ${d === selectedDay ? "selected" : ""} ${d && d < today.getDate() ? "inactive" : ""}`}
                    onClick={() => d && d >= today.getDate() && setSelectedDay(d)}
                  >
                    {d || ""}
                  </div>
                ))}
              </div>
            </div>

            {selectedDay && (
              <div className="form-section">
                <div className="form-label">Available time slots — {selectedDay} {monthName.split(" ")[0]}</div>
                <div className="time-slots">
                  {TIME_SLOTS.map(t => (
                    <div
                      key={t}
                      className={`time-slot ${UNAVAILABLE.includes(t) ? "unavailable" : ""} ${selectedTime === t ? "selected" : ""}`}
                      onClick={() => !UNAVAILABLE.includes(t) && setSelectedTime(t)}
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              className="btn-primary"
              style={{ opacity: selectedDay && selectedTime ? 1 : 0.4, cursor: selectedDay && selectedTime ? "pointer" : "default" }}
              onClick={() => selectedDay && selectedTime && setStep(2)}
            >
              Continue →
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="form-section">
              <div className="form-group">
                <label className="form-label">Property Address</label>
                <input className="form-input" placeholder="Street address, area, city..." value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-row">
                <div>
                  <label className="form-label">Property Type</label>
                  <select className="form-input filter-select" style={{ width: "100%" }}>
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Penthouse</option>
                    <option>Loft</option>
                    <option>Maisonette</option>
                    <option>Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Approximate Area (m²)</label>
                  <input className="form-input" placeholder="e.g. 120" type="number" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Additional Notes</label>
                <textarea className="form-input" rows={3} placeholder="Access instructions, parking, special requirements..." style={{ resize: "vertical" }} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" onClick={() => setStep(3)}>Continue →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="form-section">
              <div className="form-row">
                <div>
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="form-label">Phone Number *</label>
                  <input className="form-input" placeholder="+30 ..." value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input className="form-input" placeholder="your@email.com" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>

            <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24, marginBottom: 32 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-dim)", marginBottom: 16 }}>Booking Summary</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px", fontSize: 14 }}>
                <div><span style={{ color: "var(--text-dim)" }}>Date: </span><span style={{ color: "var(--text)" }}>{selectedDay} {monthName}</span></div>
                <div><span style={{ color: "var(--text-dim)" }}>Time: </span><span style={{ color: "var(--text)" }}>{selectedTime}</span></div>
                <div><span style={{ color: "var(--text-dim)" }}>Address: </span><span style={{ color: "var(--text)" }}>{form.address || "—"}</span></div>
                <div><span style={{ color: "var(--text-dim)" }}>Service: </span><span style={{ color: "var(--gold)" }}>Matterport 3D Scan</span></div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
              <button
                className="btn-primary"
                style={{ opacity: form.name && form.email ? 1 : 0.4 }}
                onClick={handleSubmit}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function BookingConfirmPage({ setPage }) {
  return (
    <div className="page">
      <div className="confirm-page">
        <div className="confirm-icon">✓</div>
        <h1 className="section-title" style={{ marginBottom: 16 }}>Booking Confirmed</h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.7, fontWeight: 300, marginBottom: 32 }}>
          Your VR scanning appointment has been confirmed. Our certified Matterport operator will contact you within 2 hours to reconfirm access and any details.
        </p>
        <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24, marginBottom: 32, textAlign: "left" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 16 }}>What happens next</div>
          {["Our operator reviews your booking and confirms availability", "You receive a detailed confirmation email with operator contact", "Day of: operator arrives with full Matterport equipment", "Scan is processed and your VR tour goes live within 24h"].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 12, alignItems: "flex-start" }}>
              <span style={{ minWidth: 22, height: 22, borderRadius: "50%", background: "rgba(201,169,110,0.12)", border: "1px solid var(--border-strong)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "var(--gold)" }}>{i + 1}</span>
              <span style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.5, fontWeight: 300 }}>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn-primary" onClick={() => setPage("dashboard")}>Go to Dashboard</button>
          <button className="btn-outline" onClick={() => setPage("home")}>Back to Home</button>
        </div>
      </div>
    </div>
  );
}

function SubscriptionPage({ setPage }) {
  const [current] = useState("professional");

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "€49",
      period: "/month",
      features: ["Up to 3 active listings", "1 VR scan included/month", "Basic analytics", "Email support", "Standard listing placement"],
      cta: "Downgrade"
    },
    {
      id: "professional",
      name: "Professional",
      price: "€129",
      period: "/month",
      featured: true,
      features: ["Up to 15 active listings", "3 VR scans included/month", "Advanced analytics & insights", "Priority support", "Featured listing placement", "Custom branding on tours"],
      cta: "Current Plan"
    },
    {
      id: "agency",
      name: "Agency",
      price: "€349",
      period: "/month",
      features: ["Unlimited active listings", "10 VR scans included/month", "Full analytics suite", "Dedicated account manager", "Premium placement & homepage feature", "White-label VR tours", "API access"],
      cta: "Upgrade"
    }
  ];

  return (
    <div className="page">
      <div className="sub-page">
        <div className="section-tag">Subscription Management</div>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Your Plan</h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)", fontWeight: 300, marginBottom: 40 }}>Manage your subscription and VR scan credits.</p>

        <div className="current-plan-bar">
          <div>
            <div style={{ fontSize: 12, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Current Plan</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "var(--gold-light)", marginTop: 4 }}>Professional</div>
          </div>
          <div style={{ height: 48, width: 1, background: "var(--border)" }} />
          <div className="usage-bar-wrap">
            <div className="usage-label"><span>VR Scans Used</span><span>2 / 3</span></div>
            <div className="usage-track"><div className="usage-fill" style={{ width: "66%" }} /></div>
          </div>
          <div className="usage-bar-wrap">
            <div className="usage-label"><span>Active Listings</span><span>3 / 15</span></div>
            <div className="usage-track"><div className="usage-fill" style={{ width: "20%" }} /></div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: "var(--text-dim)" }}>Next billing</div>
            <div style={{ fontSize: 15, color: "var(--text)", marginTop: 4 }}>May 1, 2025</div>
          </div>
        </div>

        <div style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 8 }}>Choose a plan</div>
        <div className="plan-cards">
          {plans.map(plan => (
            <div key={plan.id} className={`plan-card ${plan.featured ? "featured" : ""}`}>
              {plan.featured && <div className="plan-badge">Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "12px 0" }}>
                <div className="plan-price">{plan.price}</div>
                <div className="plan-period">{plan.period}</div>
              </div>
              <div className="plan-features">
                {plan.features.map(f => (
                  <div key={f} className="plan-feature">
                    <span className="check">◆</span>
                    <span style={{ fontSize: 13 }}>{f}</span>
                  </div>
                ))}
              </div>
              <button
                className={plan.id === current ? "contact-btn-outline" : "contact-btn"}
                style={{ width: "100%", marginTop: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", padding: "13px", cursor: "pointer", borderRadius: "var(--radius)", background: plan.id === current ? "transparent" : "var(--gold)", color: plan.id === current ? "var(--gold)" : "#0a0a0a", border: plan.id === current ? "1px solid var(--border-strong)" : "none", transition: "all 0.2s" }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>Need more VR scans this month?</div>
          <p style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 300 }}>Purchase additional scans outside your plan. Each extra scan is €59 and processed within 48h.</p>
          <button className="btn-outline" style={{ marginTop: 16 }} onClick={() => setPage("booking")}>Book Extra Scan</button>
        </div>
      </div>
    </div>
  );
}

function DashboardPage({ setPage }) {
  return (
    <div className="page">
      <div className="dash-page">
        <div className="dash-top">
          <div>
            <div className="section-tag">Realtor Portal</div>
            <h1 className="section-title">VR Portfolio</h1>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
            <button className="btn-outline" onClick={() => setPage("subscription")}>Manage Plan</button>
            <button className="btn-primary" onClick={() => setPage("booking")}>+ Book New Scan</button>
          </div>
        </div>

        <div className="dash-metrics">
          <div className="metric-card">
            <div className="metric-label">Active Listings</div>
            <div className="metric-val">3</div>
            <div className="metric-change">↑ +1 this month</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Total VR Views</div>
            <div className="metric-val">1,461</div>
            <div className="metric-change">↑ +23% vs last month</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Total Inquiries</div>
            <div className="metric-val">21</div>
            <div className="metric-change">↑ +4 this week</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Scans Remaining</div>
            <div className="metric-val">1</div>
            <div style={{ fontSize: 12, color: "var(--gold)", marginTop: 4 }}>Professional Plan</div>
          </div>
        </div>

        <div className="listings-table">
          <div className="table-header">
            <div>Property</div>
            <div>Price</div>
            <div>VR Views</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          {REALTOR_LISTINGS.map(listing => (
            <div key={listing.id} className="table-row">
              <div>
                <div className="table-prop-name">{listing.title}</div>
                <div className="table-prop-loc">{listing.location}</div>
              </div>
              <div className="table-cell">{listing.price}</div>
              <div className="table-cell">{listing.views.toLocaleString()}</div>
              <div>
                <span className={`status-badge ${listing.status === "active" ? "status-active" : "status-pending"}`}>
                  {listing.status === "active" ? "Live" : "Processing"}
                </span>
              </div>
              <div className="row-actions">
                <button className="row-btn" onClick={() => setPage({ name: "detail", id: listing.id })}>View</button>
                <button className="row-btn">Edit</button>
                <button className="row-btn" style={{ color: "rgba(220,80,80,0.7)" }}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 20 }}>Upcoming Bookings</div>
          {[
            { date: "April 25, 2025", time: "10:00", address: "Odos Kifissias 44, Marousi", operator: "Yiannis K." },
            { date: "May 3, 2025", time: "14:00", address: "Odos Voukourestiou 12, Kolonaki", operator: "Pending assignment" }
          ].map((b, i) => (
            <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "12px 0", borderBottom: i === 0 ? "1px solid var(--border)" : "none" }}>
              <div style={{ minWidth: 140 }}>
                <div style={{ fontSize: 14, color: "var(--text)" }}>{b.date}</div>
                <div style={{ fontSize: 12, color: "var(--gold)" }}>{b.time}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: "var(--text-muted)" }}>{b.address}</div>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-dim)" }}>Operator: {b.operator}</div>
              <button className="row-btn">Reschedule</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AUTH CSS ───────────────────────────────────────────────────────────────
const authCss = `
  .auth-shell {
    min-height: 100vh; display: grid;
    grid-template-columns: 1fr 1fr;
    background: var(--dark);
  }
  @media (max-width: 860px) {
    .auth-shell { grid-template-columns: 1fr; }
    .auth-panel-left { display: none; }
  }
  .auth-panel-left {
    background: var(--dark-2);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    justify-content: space-between;
    padding: 48px;
    position: relative; overflow: hidden;
  }
  .auth-left-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(201,169,110,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,169,110,0.04) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .auth-left-content { position: relative; z-index: 1; }
  .auth-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 300; letter-spacing: 0.1em;
    color: var(--gold-light);
  }
  .auth-logo span { color: var(--gold); font-style: italic; }
  .auth-left-tagline {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 52px); font-weight: 300;
    color: var(--text); line-height: 1.1; margin-top: 48px;
  }
  .auth-left-tagline em { font-style: italic; color: var(--gold-light); }
  .auth-left-sub {
    font-size: 15px; color: var(--text-muted); font-weight: 300;
    line-height: 1.6; margin-top: 20px; max-width: 360px;
  }
  .auth-left-stats { display: flex; gap: 32px; margin-top: 48px; }
  .auth-stat { }
  .auth-stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px; font-weight: 400; color: var(--gold-light);
  }
  .auth-stat-label {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--text-dim); margin-top: 2px;
  }
  .auth-left-quote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px; font-style: italic; color: var(--text-muted);
    border-left: 2px solid var(--border-strong); padding-left: 16px;
  }

  .auth-panel-right {
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    padding: 48px 40px; min-height: 100vh;
  }
  .auth-form-wrap { width: 100%; max-width: 420px; }
  .auth-back {
    background: none; border: none; color: var(--text-dim);
    font-size: 13px; cursor: pointer; padding: 0; margin-bottom: 32px;
    display: flex; align-items: center; gap: 8px;
    transition: color 0.2s; letter-spacing: 0.04em;
  }
  .auth-back:hover { color: var(--gold); }

  .role-selector {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
    margin-bottom: 28px;
  }
  .role-card {
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 16px 12px;
    text-align: center; cursor: pointer; transition: all 0.2s;
  }
  .role-card:hover { border-color: var(--border-strong); }
  .role-card.selected {
    border-color: var(--gold);
    background: rgba(201,169,110,0.06);
  }
  .role-icon {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; color: var(--gold); margin-bottom: 6px;
  }
  .role-label { font-size: 12px; font-weight: 500; color: var(--text); letter-spacing: 0.04em; }
  .role-desc { font-size: 11px; color: var(--text-dim); margin-top: 3px; }

  .auth-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 32px; font-weight: 300; color: var(--text); margin-bottom: 6px;
  }
  .auth-subtitle { font-size: 14px; color: var(--text-muted); font-weight: 300; margin-bottom: 32px; }

  .auth-form { display: flex; flex-direction: column; gap: 16px; }
  .auth-field { display: flex; flex-direction: column; gap: 6px; }
  .auth-label {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--text-muted);
  }
  .auth-input {
    background: var(--dark-2); border: 1px solid var(--border);
    color: var(--text); padding: 13px 16px;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    border-radius: var(--radius); outline: none; transition: border-color 0.2s;
    width: 100%;
  }
  .auth-input:focus { border-color: var(--border-strong); }
  .auth-input::placeholder { color: var(--text-dim); }

  .auth-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  .auth-submit {
    width: 100%; background: var(--gold); color: #0a0a0a;
    border: none; padding: 14px;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; border-radius: var(--radius); transition: all 0.2s;
    margin-top: 8px;
  }
  .auth-submit:hover { background: var(--gold-light); transform: translateY(-1px); }
  .auth-submit:disabled { opacity: 0.4; cursor: default; transform: none; }

  .auth-divider {
    display: flex; align-items: center; gap: 12px; margin: 20px 0;
  }
  .auth-divider-line { flex: 1; height: 1px; background: var(--border); }
  .auth-divider-text { font-size: 12px; color: var(--text-dim); }

  .auth-switch {
    text-align: center; margin-top: 24px;
    font-size: 14px; color: var(--text-muted);
  }
  .auth-switch-btn {
    background: none; border: none; color: var(--gold);
    font-size: 14px; cursor: pointer; padding: 0; transition: color 0.2s;
    text-decoration: underline; text-underline-offset: 3px;
  }
  .auth-switch-btn:hover { color: var(--gold-light); }

  .auth-terms {
    font-size: 12px; color: var(--text-dim); text-align: center;
    margin-top: 20px; line-height: 1.5;
  }
  .google-btn {
    width: 100%; background: var(--dark-2);
    border: 1px solid var(--border-strong);
    color: var(--text); padding: 13px 16px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 400;
    border-radius: var(--radius); cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 12px;
    transition: all 0.2s; letter-spacing: 0.01em;
  }
  .google-btn:hover { background: rgba(255,255,255,0.04); border-color: rgba(201,169,110,0.55); }
  .google-btn:active { transform: scale(0.99); }
  .google-btn:disabled { opacity: 0.4; cursor: default; }
  .auth-error {
    background: rgba(220,80,80,0.08); border: 1px solid rgba(220,80,80,0.2);
    color: #e06060; font-size: 13px; padding: 10px 14px;
    border-radius: var(--radius); margin-bottom: 4px;
  }
  .auth-success {
    background: rgba(76,175,130,0.08); border: 1px solid rgba(76,175,130,0.2);
    color: #4caf82; font-size: 13px; padding: 10px 14px;
    border-radius: var(--radius); margin-bottom: 4px;
  }
  .pw-strength { margin-top: 6px; }
  .pw-strength-bar {
    height: 3px; border-radius: 2px; background: var(--dark-4);
    overflow: hidden; margin-bottom: 4px;
  }
  .pw-strength-fill { height: 100%; border-radius: 2px; transition: width 0.3s, background 0.3s; }
  .pw-strength-label { font-size: 11px; color: var(--text-dim); }

  .realtor-extra {
    background: var(--dark-3); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 16px; margin-top: 4px;
  }
  .realtor-extra-title {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--gold); margin-bottom: 12px;
  }

  .user-menu {
    position: relative;
  }
  .user-menu-btn {
    background: var(--dark-2); border: 1px solid var(--border);
    color: var(--text-muted); font-family: 'DM Sans', sans-serif;
    font-size: 13px; padding: 8px 16px; cursor: pointer;
    border-radius: var(--radius); display: flex; align-items: center; gap: 8px;
    transition: all 0.2s;
  }
  .user-menu-btn:hover { border-color: var(--border-strong); color: var(--text); }
  .user-avatar {
    width: 26px; height: 26px; border-radius: 50%;
    background: rgba(201,169,110,0.12); border: 1px solid var(--border-strong);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 500; color: var(--gold);
  }
  .user-dropdown {
    position: absolute; top: calc(100% + 8px); right: 0;
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius-lg); min-width: 200px;
    overflow: hidden; z-index: 200;
  }
  .user-dropdown-header {
    padding: 14px 16px; border-bottom: 1px solid var(--border);
  }
  .user-dropdown-name { font-size: 14px; color: var(--text); font-weight: 400; }
  .user-dropdown-role {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em;
    color: var(--gold); margin-top: 2px;
  }
  .user-dropdown-item {
    display: block; width: 100%; background: none; border: none;
    color: var(--text-muted); font-family: 'DM Sans', sans-serif;
    font-size: 13px; padding: 11px 16px; cursor: pointer;
    text-align: left; transition: all 0.15s;
    border-bottom: 1px solid var(--border);
  }
  .user-dropdown-item:last-child { border-bottom: none; }
  .user-dropdown-item:hover { background: rgba(255,255,255,0.03); color: var(--text); }
  .user-dropdown-item.danger { color: rgba(220,80,80,0.8); }
  .user-dropdown-item.danger:hover { color: #e06060; }
`;

// ─── AUTH PAGES ──────────────────────────────────────────────────────────────

const ROLES = [
  { id: "buyer", icon: "◎", label: "Buyer / Renter", desc: "Browse & tour homes" },
  { id: "realtor", icon: "◈", label: "Realtor", desc: "List & manage properties" },
  { id: "manager", icon: "◆", label: "Manager", desc: "Platform administration" },
];

function pwStrength(pw) {
  if (!pw) return { score: 0, label: "", color: "transparent" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "", color: "transparent" },
    { label: "Weak", color: "#e06060" },
    { label: "Fair", color: "#e0a060" },
    { label: "Good", color: "#c9a96e" },
    { label: "Strong", color: "#4caf82" },
  ];
  return { score, ...map[score] };
}

function AuthLeftPanel({ role, setPage }) {
  const content = {
    buyer: {
      tag: "Welcome to VRestate Greece",
      headline: <>Discover your next home<br /><em>in full immersion.</em></>,
      sub: "Every listing on our platform includes a certified 3D Matterport VR tour. Browse hundreds of properties from the comfort of your home.",
      quote: "\"The first time I toured a penthouse in Kolonaki virtually, I knew this was the future of property search.\""
    },
    realtor: {
      tag: "Realtor Portal — VRestate Greece",
      headline: <>List smarter.<br /><em>Close faster.</em></>,
      sub: "Access professional VR scanning services, manage your entire property portfolio, and reach buyers before they even step foot inside.",
      quote: "\"Since listing with VR tours, my inquiry rate tripled within the first month.\""
    },
    manager: {
      tag: "Management Console — VRestate Greece",
      headline: <>Full platform<br /><em>in your hands.</em></>,
      sub: "Monitor bookings, manage realtor accounts, review subscriptions, and control every aspect of the platform from one dashboard.",
      quote: "\"360 Points of View — the team behind the tours.\""
    },
  };
  const c = content[role] || content.buyer;

  return (
    <div className="auth-panel-left">
      <div className="auth-left-grid" />
      <div className="auth-left-content">
        <div className="auth-logo" style={{cursor:"pointer"}} onClick={() => setPage("home")}>VR<span>estate</span> Greece</div>
        <h2 className="auth-left-tagline">{c.headline}</h2>
        <p className="auth-left-sub">{c.sub}</p>
        <div className="auth-left-stats">
          <div className="auth-stat">
            <div className="auth-stat-num">340+</div>
            <div className="auth-stat-label">VR Listings</div>
          </div>
          <div className="auth-stat">
            <div className="auth-stat-num">127</div>
            <div className="auth-stat-label">Realtors</div>
          </div>
          <div className="auth-stat">
            <div className="auth-stat-num">3×</div>
            <div className="auth-stat-label">Faster Sales</div>
          </div>
        </div>
      </div>
      <div className="auth-left-quote">{c.quote}</div>
    </div>
  );
}


// ─── GOOGLE AUTH ─────────────────────────────────────────────────────────────
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
    <path d="M3.964 10.707A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.96L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

function GoogleButton({ role, label, setUser, setPage, onLoad }) {
  const [loading, setLoading] = useState(false);

  const GOOGLE_NAMES = ["Alexandros Petrou", "Sophia Nikolaou", "Ioannis Vasiliou", "Katerina Dimitriou"];

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      const name = GOOGLE_NAMES[Math.floor(Math.random() * GOOGLE_NAMES.length)];
      const initials = name.split(" ").map(n => n[0]).join("");
      const email = name.toLowerCase().replace(" ", ".") + "@gmail.com";
      setUser({ name, email, role, initials, via: "google" });
      if (onLoad) onLoad();
      if (role === "realtor") setPage("dashboard");
      else if (role === "manager") setPage("admin");
      else setPage("home");
      setLoading(false);
    }, 1200);
  };

  return (
    <button className="google-btn" onClick={handleGoogleAuth} disabled={loading}>
      {loading ? (
        <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Connecting to Google...</span>
      ) : (
        <>
          <GoogleIcon />
          <span>{label || "Continue with Google"}</span>
        </>
      )}
    </button>
  );
}

function LoginPage({ setPage, setUser }) {
  const [role, setRole] = useState("buyer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleReset = async () => {
    if (!resetEmail) return;
    await supabase.auth.resetPasswordForEmail(resetEmail, {
      redirectTo: window.location.origin,
    });
    setResetSent(true);
  };

  const handleLogin = async () => {
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) { setError(authError.message); setLoading(false); return; }
      // Fetch profile from profiles table
      const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single();
      const profileRole = profile?.role || role;
      const firstName = profile?.first_name || "";
      const lastName = profile?.last_name || "";
      const name = `${firstName} ${lastName}`.trim() || email.split("@")[0];
      const initials = (firstName[0] || email[0]).toUpperCase() + (lastName[0] || "").toUpperCase();
      setUser({ id: data.user.id, name, email, role: profileRole, initials });
      if (profileRole === "realtor") setPage("dashboard");
      else if (profileRole === "manager") setPage("admin");
      else setPage("home");
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="auth-shell">
      <AuthLeftPanel role={role} setPage={setPage} />
      <div className="auth-panel-right">
        <div className="auth-form-wrap">
          <button className="auth-back" onClick={() => setPage("home")}>← Back to platform</button>

          <div className="auth-title">Welcome back</div>
          <div className="auth-subtitle">Sign in to your account</div>

          <div className="role-selector">
            {ROLES.map(r => (
              <div key={r.id} className={`role-card ${role === r.id ? "selected" : ""}`} onClick={() => { setRole(r.id); setError(""); }}>
                <div className="role-icon">{r.icon}</div>
                <div className="role-label">{r.label}</div>
                <div className="role-desc">{r.desc}</div>
              </div>
            ))}
          </div>

          {error && <div className="auth-error">{error}</div>}

          <div className="auth-form">
            <div className="auth-field">
              <label className="auth-label">Email Address</label>
              <input className="auth-input" type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            <div className="auth-field">
              <label className="auth-label">Password</label>
              <input className="auth-input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>

            <button className="auth-submit" onClick={handleLogin} disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <div className="auth-divider">
              <div className="auth-divider-line" />
              <div className="auth-divider-text">or</div>
              <div className="auth-divider-line" />
            </div>

            <GoogleButton role={role} label="Sign in with Google" setUser={setUser} setPage={setPage} />
          </div>

          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button className="auth-switch-btn" style={{ fontSize: 13 }} onClick={() => setShowReset(true)}>
              Forgot your password?
            </button>
          </div>
          {showReset && (
            <div style={{ background: "var(--dark-3)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 20, marginTop: 16 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>Enter your email to receive a reset link:</div>
              <input className="auth-input" type="email" placeholder="your@email.com" value={resetEmail} onChange={e => setResetEmail(e.target.value)} style={{ marginBottom: 10 }} />
              <button className="auth-submit" style={{ padding: "10px" }} onClick={handleReset} disabled={resetSent}>
                {resetSent ? "Reset email sent ✓" : "Send Reset Link"}
              </button>
            </div>
          )}

          <div className="auth-switch">
            Don't have an account?{" "}
            <button className="auth-switch-btn" onClick={() => setPage({ name: "signup", role })}>
              Create one
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SignupPage({ setPage, setUser, initialRole }) {
  const [role, setRole] = useState(initialRole || "buyer");
  const [signedInAfterSignup, setSignedInAfterSignup] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "", confirm: "", agency: "", license: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const strength = pwStrength(form.password);

  const handleSignup = async () => {
    setError("");
    if (!form.firstName || !form.lastName || !form.email || !form.password) { setError("Please fill in all required fields."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (role === "manager") { setError("Manager accounts require an invitation. Contact the platform admin."); return; }
    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            first_name: form.firstName,
            last_name: form.lastName,
            role,
            phone: form.phone || "",
            agency: form.agency || "",
            license: form.license || "",
          }
        }
      });

      if (authError) {
        const msg = authError.message || authError.msg || authError.error_description || JSON.stringify(authError);
        setError(msg);
        setLoading(false);
        return;
      }

      // Supabase returns identities:[] when email confirmation is required
      // In that case the user exists but has no session yet
      const userId = data?.user?.id;
      const needsConfirmation = !data?.user?.confirmed_at && !data?.access_token;

      if (needsConfirmation) {
        // Email confirmation required — tell the user to check inbox
        setDone(true);
        setLoading(false);
        return;
      }

      // Auto-confirmed (email confirmation disabled in Supabase) — insert profile
      if (userId) {
        await supabase.from("profiles").insert({
          id: userId,
          email: form.email,
          first_name: form.firstName,
          last_name: form.lastName,
          role,
          phone: form.phone || "",
          agency: form.agency || "",
          license_number: form.license || "",
        });
        const name = `${form.firstName} ${form.lastName}`;
        setUser({ id: userId, name, email: form.email, role, initials: (form.firstName[0] + form.lastName[0]).toUpperCase() });
      setSignedInAfterSignup(true);
      }

      setDone(true);
      setLoading(false);
      setTimeout(() => {
        if (role === "realtor") setPage("dashboard");
        else setPage("home");
      }, 2000);

    } catch (e) {
      setError("Error: " + (e?.message || JSON.stringify(e)));
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <AuthLeftPanel role={role} setPage={setPage} />
      <div className="auth-panel-right">
        <div className="auth-form-wrap">
          <button className="auth-back" onClick={() => setPage("login")}>← Back to sign in</button>

          <div className="auth-title">Create account</div>
          <div className="auth-subtitle">Join VRestate Greece today</div>

          <div className="role-selector">
            {ROLES.filter(r => r.id !== "manager").map(r => (
              <div key={r.id} className={`role-card ${role === r.id ? "selected" : ""}`} onClick={() => { setRole(r.id); setError(""); }}>
                <div className="role-icon">{r.icon}</div>
                <div className="role-label">{r.label}</div>
                <div className="role-desc">{r.desc}</div>
              </div>
            ))}
            <div className="role-card" style={{ opacity: 0.4, cursor: "default" }}>
              <div className="role-icon">◆</div>
              <div className="role-label">Manager</div>
              <div className="role-desc">Invite only</div>
            </div>
          </div>

          {error && <div className="auth-error">{error}</div>}
          {done && (
            <div className="auth-success" style={{ lineHeight: 1.6 }}>
              ✓ Account created!{" "}
              {!signedInAfterSignup
                ? "Check your email and click the confirmation link to activate your account."
                : "Redirecting you now..."}
            </div>
          )}

          {!done && (
            <div className="auth-form">
              <div className="auth-row">
                <div className="auth-field">
                  <label className="auth-label">First Name *</label>
                  <input className="auth-input" placeholder="Nikos" value={form.firstName} onChange={set("firstName")} />
                </div>
                <div className="auth-field">
                  <label className="auth-label">Last Name *</label>
                  <input className="auth-input" placeholder="Papadopoulos" value={form.lastName} onChange={set("lastName")} />
                </div>
              </div>
              <div className="auth-field">
                <label className="auth-label">Email Address *</label>
                <input className="auth-input" type="email" placeholder="your@email.com" value={form.email} onChange={set("email")} />
              </div>
              <div className="auth-field">
                <label className="auth-label">Phone Number</label>
                <input className="auth-input" type="tel" placeholder="+30 69..." value={form.phone} onChange={set("phone")} />
              </div>

              {role === "realtor" && (
                <div className="realtor-extra">
                  <div className="realtor-extra-title">Realtor Details</div>
                  <div className="auth-field" style={{ marginBottom: 12 }}>
                    <label className="auth-label">Agency Name</label>
                    <input className="auth-input" placeholder="Your agency or independent" value={form.agency} onChange={set("agency")} />
                  </div>
                  <div className="auth-field">
                    <label className="auth-label">License Number</label>
                    <input className="auth-input" placeholder="RE-XXXXX (optional)" value={form.license} onChange={set("license")} />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label className="auth-label">Password *</label>
                <input className="auth-input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={set("password")} />
                {form.password && (
                  <div className="pw-strength">
                    <div className="pw-strength-bar">
                      <div className="pw-strength-fill" style={{ width: `${strength.score * 25}%`, background: strength.color }} />
                    </div>
                    <div className="pw-strength-label" style={{ color: strength.color }}>{strength.label}</div>
                  </div>
                )}
              </div>
              <div className="auth-field">
                <label className="auth-label">Confirm Password *</label>
                <input className="auth-input" type="password" placeholder="Repeat password" value={form.confirm} onChange={set("confirm")} />
              </div>

              <button className="auth-submit" onClick={handleSignup} disabled={loading}>
                {loading ? "Creating account..." : `Create ${role === "realtor" ? "Realtor" : "Buyer"} Account`}
              </button>

              <div className="auth-divider">
                <div className="auth-divider-line" />
                <div className="auth-divider-text">or</div>
                <div className="auth-divider-line" />
              </div>

              <GoogleButton role={role} label="Sign up with Google" setUser={setUser} setPage={setPage} />

              <div className="auth-terms">
                By signing up you agree to our Terms of Service and Privacy Policy. Your data is handled in accordance with GDPR.
              </div>
            </div>
          )}

          <div className="auth-switch">
            Already have an account?{" "}
            <button className="auth-switch-btn" onClick={() => setPage("login")}>Sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN PAGE ──────────────────────────────────────────────────────────────
function AdminPage({ setPage, user }) {
  const [tab, setTab] = useState("overview");

  const realtors = [
    { name: "Nikos Papadopoulos", email: "nikos@agency.gr", plan: "Professional", listings: 3, status: "active" },
    { name: "Elena Christodoulou", email: "elena@realty.gr", plan: "Agency", listings: 12, status: "active" },
    { name: "Dimitris Alexiou", email: "d.alexiou@gr", plan: "Starter", listings: 1, status: "pending" },
    { name: "Maria Stavrou", email: "mstavrou@realty.gr", plan: "Professional", listings: 5, status: "active" },
    { name: "Konstantinos Georgiou", email: "kg@luxury.gr", plan: "Agency", listings: 9, status: "active" },
  ];

  const bookings = [
    { date: "Apr 25", time: "10:00", address: "Odos Kifissias 44, Marousi", realtor: "Nikos P.", status: "confirmed" },
    { date: "Apr 28", time: "14:00", address: "Vouliagmenis 12, Glyfada", realtor: "Maria S.", status: "pending" },
    { date: "May 3", time: "09:00", address: "Skoufa 8, Kolonaki", realtor: "Elena C.", status: "confirmed" },
    { date: "May 5", time: "11:00", address: "Poseidonos 40, Vouliagmeni", realtor: "Konstantinos G.", status: "pending" },
  ];

  return (
    <div className="page">
      <div className="dash-page">
        <div className="dash-top">
          <div>
            <div className="section-tag">Management Console</div>
            <h1 className="section-title">Admin Panel</h1>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 13, color: "var(--text-dim)" }}>
            Logged in as <span style={{ color: "var(--gold)" }}>{user?.name}</span>
          </div>
        </div>

        <div className="dash-metrics">
          {[
            { label: "Total Listings", val: "340", change: "+12 this week" },
            { label: "Active Realtors", val: "127", change: "+3 this month" },
            { label: "Bookings (Apr)", val: "48", change: "↑ +18% vs Mar" },
            { label: "Revenue (Apr)", val: "€14,280", change: "↑ +22% vs Mar" },
          ].map(m => (
            <div key={m.label} className="metric-card">
              <div className="metric-label">{m.label}</div>
              <div className="metric-val">{m.val}</div>
              <div className="metric-change">{m.change}</div>
            </div>
          ))}
        </div>

        <div className="tabs">
          {["overview", "realtors", "bookings", "listings"].map(t => (
            <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>{t}</button>
          ))}
        </div>

        {tab === "overview" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", marginBottom: 16 }}>Subscription Breakdown</div>
              {[
                { plan: "Agency", count: 18, color: "var(--gold)" },
                { plan: "Professional", count: 64, color: "var(--gold-light)" },
                { plan: "Starter", count: 45, color: "var(--text-dim)" },
              ].map(s => (
                <div key={s.plan} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                    <span style={{ color: "var(--text-muted)" }}>{s.plan}</span>
                    <span style={{ color: s.color }}>{s.count} realtors</span>
                  </div>
                  <div style={{ height: 4, background: "var(--dark-4)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(s.count / 127) * 100}%`, background: s.color, borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", marginBottom: 16 }}>Recent Activity</div>
              {[
                { action: "New realtor signup", detail: "Elena C. — Agency plan", time: "2h ago" },
                { action: "VR scan completed", detail: "Vouliagmeni Villa — uploaded", time: "4h ago" },
                { action: "Booking confirmed", detail: "Marousi scan — Apr 25", time: "6h ago" },
                { action: "Listing published", detail: "Penthouse Glyfada — live", time: "1d ago" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none" }}>
                  <div>
                    <div style={{ fontSize: 13, color: "var(--text)" }}>{a.action}</div>
                    <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>{a.detail}</div>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-dim)", whiteSpace: "nowrap" }}>{a.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "realtors" && (
          <div className="listings-table">
            <div className="table-header" style={{ gridTemplateColumns: "2fr 2fr 1fr 1fr 100px" }}>
              <div>Realtor</div><div>Email</div><div>Plan</div><div>Listings</div><div>Status</div>
            </div>
            {realtors.map((r, i) => (
              <div key={i} className="table-row" style={{ gridTemplateColumns: "2fr 2fr 1fr 1fr 100px" }}>
                <div className="table-prop-name">{r.name}</div>
                <div className="table-cell" style={{ fontSize: 13 }}>{r.email}</div>
                <div className="table-cell">{r.plan}</div>
                <div className="table-cell">{r.listings}</div>
                <div><span className={`status-badge ${r.status === "active" ? "status-active" : "status-pending"}`}>{r.status}</span></div>
              </div>
            ))}
          </div>
        )}

        {tab === "bookings" && (
          <div className="listings-table">
            <div className="table-header" style={{ gridTemplateColumns: "1fr 1fr 2fr 1fr 100px" }}>
              <div>Date</div><div>Time</div><div>Address</div><div>Realtor</div><div>Status</div>
            </div>
            {bookings.map((b, i) => (
              <div key={i} className="table-row" style={{ gridTemplateColumns: "1fr 1fr 2fr 1fr 100px" }}>
                <div className="table-cell">{b.date}</div>
                <div className="table-cell">{b.time}</div>
                <div className="table-prop-name" style={{ fontSize: 13 }}>{b.address}</div>
                <div className="table-cell">{b.realtor}</div>
                <div><span className={`status-badge ${b.status === "confirmed" ? "status-active" : "status-pending"}`}>{b.status}</span></div>
              </div>
            ))}
          </div>
        )}

        {tab === "listings" && (
          <div className="listings-grid">
            {PROPERTIES.map(p => <PropertyCard key={p.id} property={p} setPage={setPage} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── USER MENU ───────────────────────────────────────────────────────────────
function UserMenu({ user, setUser, setPage }) {
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setOpen(false);
    setPage("home");
  };

  const roleNav = {
    realtor: [
      { label: "My Dashboard", page: "dashboard" },
      { label: "Book a Scan", page: "booking" },
      { label: "Subscription", page: "subscription" },
    ],
    buyer: [
      { label: "Browse Listings", page: "listings" },
    ],
    manager: [
      { label: "Admin Panel", page: "admin" },
    ],
  };

  return (
    <div className="user-menu">
      <button className="user-menu-btn" onClick={() => setOpen(o => !o)}>
        <div className="user-avatar">{user.initials}</div>
        <span>{user.name.split(" ")[0]}</span>
        <span style={{ fontSize: 10, opacity: 0.5 }}>▼</span>
      </button>
      {open && (
        <div className="user-dropdown">
          <div className="user-dropdown-header">
            <div className="user-dropdown-name">{user.name}</div>
            <div className="user-dropdown-role">{user.role}</div>
          </div>
          {(roleNav[user.role] || []).map(item => (
            <button key={item.page} className="user-dropdown-item" onClick={() => { setPage(item.page); setOpen(false); }}>
              {item.label}
            </button>
          ))}
          <button className="user-dropdown-item danger" onClick={handleLogout}>Sign Out</button>
        </div>
      )}
    </div>
  );
}

// ─── UPDATED NAV ─────────────────────────────────────────────────────────────
function Nav({ page, setPage, user, setUser }) {
  const pageName = typeof page === "object" ? page.name : page;
  const isRealtor = user?.role === "realtor";
  const isManager = user?.role === "manager";

  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage("home")}>
        VR<span>estate</span> Greece
      </div>
      <div className="nav-links">
        <button className={`nav-link ${pageName === "listings" ? "active" : ""}`} onClick={() => setPage("listings")}>Browse</button>
        {isRealtor && <>
          <button className={`nav-link ${pageName === "booking" ? "active" : ""}`} onClick={() => setPage("booking")}>Book Scan</button>
          <button className={`nav-link ${pageName === "dashboard" ? "active" : ""}`} onClick={() => setPage("dashboard")}>Portfolio</button>
          <button className={`nav-link ${pageName === "subscription" ? "active" : ""}`} onClick={() => setPage("subscription")}>Plans</button>
        </>}
        {isManager && (
          <button className={`nav-link ${pageName === "admin" ? "active" : ""}`} onClick={() => setPage("admin")}>Admin</button>
        )}
      </div>
      {user ? (
        <UserMenu user={user} setUser={setUser} setPage={setPage} />
      ) : (
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-outline" style={{ padding: "8px 18px", fontSize: 12 }} onClick={() => setPage("login")}>Sign In</button>
          <button className="nav-btn" onClick={() => setPage({ name: "signup", role: "buyer" })}>Get Started</button>
        </div>
      )}
    </nav>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 1 — SUPABASE CONFIG (mock layer — swap with real keys in production)
// ═══════════════════════════════════════════════════════════════════════════════

// ─── SUPABASE CONFIG ─────────────────────────────────────────────────────────
const SB_URL = "https://uvgbvegcsqcqscsecvgj.supabase.co";
const SB_KEY = "sb_publishable_XTOcfLWxjI7E_vLo9aTVzQ_31ot7dG5";

// ─── PURE FETCH SUPABASE CLIENT (no CDN needed) ───────────────────────────────
const _sbFetch = async (path, opts = {}) => {
  const res = await fetch(`${SB_URL}${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      "apikey": SB_KEY,
      "Authorization": `Bearer ${_session?.access_token || SB_KEY}`,
      ...opts.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return { data: null, error: data };
  return { data, error: null };
};

let _session = null;

// Persist session to localStorage
const _saveSession = (s) => { _session = s; try { localStorage.setItem("sb_session", JSON.stringify(s)); } catch(e){} };
const _loadSession = () => { try { const s = JSON.parse(localStorage.getItem("sb_session")); _session = s; return s; } catch(e){ return null; } };

const supabase = {
  auth: {
    signInWithPassword: async ({ email, password }) => {
      const { data, error } = await _sbFetch("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (error) return { data: null, error };
      _saveSession(data);
      return { data: { user: data.user, session: data }, error: null };
    },

    signUp: async ({ email, password, options }) => {
      const { data, error } = await _sbFetch("/auth/v1/signup", {
        method: "POST",
        body: JSON.stringify({ email, password, data: options?.data || {} }),
      });
      if (error) return { data: null, error };
      if (data.access_token) _saveSession(data);
      return { data: { user: data.user || data }, error: null };
    },

    signOut: async () => {
      await _sbFetch("/auth/v1/logout", { method: "POST" });
      _session = null;
      try { localStorage.removeItem("sb_session"); } catch(e){}
      return { error: null };
    },

    getSession: async () => {
      const s = _loadSession();
      if (!s?.access_token) return { data: { session: null }, error: null };
      // Verify token is still valid
      const { data, error } = await _sbFetch("/auth/v1/user");
      if (error) { _session = null; try { localStorage.removeItem("sb_session"); } catch(e){} return { data: { session: null }, error: null }; }
      return { data: { session: s, user: data }, error: null };
    },

    resetPasswordForEmail: async (email) => {
      return _sbFetch("/auth/v1/recover", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
    },

    onAuthStateChange: (cb) => {
      // No-op for now — session is checked on mount via getSession
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
  },

  from: (table) => ({
    select: (cols = "*") => {
      let _filters = [];
      let _single = false;
      const builder = {
        eq: (col, val) => { _filters.push(`${col}=eq.${val}`); return builder; },
        single: () => { _single = true; return builder; },
        then: async (resolve) => {
          const qs = _filters.length ? "?" + _filters.join("&") : "";
          const headers = cols !== "*" ? { "Accept": "application/json", "Prefer": _single ? "return=representation" : "" } : {};
          const { data, error } = await _sbFetch(`/rest/v1/${table}${qs}`, { headers: { "Prefer": _single ? "return=representation" : "" } });
          if (error) return resolve({ data: null, error });
          const result = _single ? (Array.isArray(data) ? data[0] : data) : data;
          return resolve({ data: result || null, error: null });
        },
      };
      return builder;
    },
    insert: async (row) => {
      return _sbFetch(`/rest/v1/${table}`, {
        method: "POST",
        body: JSON.stringify(row),
        headers: { "Prefer": "return=representation" },
      });
    },
    update: (row) => ({
      eq: async (col, val) => _sbFetch(`/rest/v1/${table}?${col}=eq.${val}`, {
        method: "PATCH",
        body: JSON.stringify(row),
        headers: { "Prefer": "return=representation" },
      }),
    }),
    delete: () => ({
      eq: async (col, val) => _sbFetch(`/rest/v1/${table}?${col}=eq.${val}`, { method: "DELETE" }),
    }),
  }),

  storage: {
    from: (bucket) => ({
      upload: async (path, file) => {
        const url = URL.createObjectURL(file);
        return { data: { path, publicUrl: url }, error: null };
      },
      getPublicUrl: (path) => ({ data: { publicUrl: `${SB_URL}/storage/v1/object/public/${bucket}/${path}` } }),
    }),
  },
};

const delay = (ms) => new Promise(res => setTimeout(res, ms));

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 2 — ADD NEW LISTING PAGE (realtor listing submission)
// ═══════════════════════════════════════════════════════════════════════════════

const addListingCss = `
  .add-listing-page { max-width: 860px; margin: 0 auto; padding: 60px 40px; }
  .upload-zone {
    border: 1px dashed var(--border-strong); border-radius: var(--radius-lg);
    padding: 40px; text-align: center; cursor: pointer;
    transition: all 0.2s; background: var(--dark-2);
  }
  .upload-zone:hover { border-color: var(--gold); background: rgba(201,169,110,0.03); }
  .upload-zone.drag-over { border-color: var(--gold); background: rgba(201,169,110,0.06); }
  .upload-icon { font-family: 'Cormorant Garamond', serif; font-size: 36px; color: var(--gold); margin-bottom: 12px; }
  .upload-label { font-size: 15px; color: var(--text-muted); }
  .upload-sub { font-size: 12px; color: var(--text-dim); margin-top: 6px; }
  .img-previews { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 16px; }
  .img-preview { aspect-ratio: 4/3; border-radius: var(--radius); overflow: hidden; position: relative; background: var(--dark-3); }
  .img-preview img { width: 100%; height: 100%; object-fit: cover; }
  .img-remove {
    position: absolute; top: 6px; right: 6px;
    width: 22px; height: 22px; border-radius: 50%;
    background: rgba(10,10,10,0.8); border: 1px solid var(--border);
    color: var(--text-muted); font-size: 12px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }
  .img-remove:hover { background: rgba(220,80,80,0.4); color: white; }
  .step-indicator {
    display: flex; align-items: center; gap: 0; margin-bottom: 40px;
  }
  .step-dot {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 500; transition: all 0.2s;
    border: 1px solid var(--border); color: var(--text-dim); background: var(--dark-2);
    flex-shrink: 0;
  }
  .step-dot.active { border-color: var(--gold); color: var(--gold); }
  .step-dot.done { background: var(--gold); border-color: var(--gold); color: #0a0a0a; }
  .step-line { flex: 1; height: 1px; background: var(--border); }
  .step-line.done { background: var(--gold); }
  .step-label { font-size: 11px; color: var(--text-dim); margin-top: 6px; text-align: center; }
  .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .feature-toggle {
    display: flex; align-items: center; gap: 10px;
    background: var(--dark-2); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 10px 14px; cursor: pointer;
    transition: all 0.15s; font-size: 13px; color: var(--text-muted);
  }
  .feature-toggle.on { border-color: var(--gold); color: var(--gold); background: rgba(201,169,110,0.06); }
  .feature-toggle-box {
    width: 16px; height: 16px; border-radius: 3px;
    border: 1px solid currentColor; display: flex; align-items: center; justify-content: center;
    font-size: 10px; flex-shrink: 0;
  }
  .vr-url-preview {
    margin-top: 10px; padding: 12px 16px;
    background: var(--dark-3); border: 1px solid var(--border);
    border-radius: var(--radius); font-size: 12px; color: var(--text-dim);
  }
  .listing-success {
    text-align: center; padding: 60px 40px;
  }
  .success-ring {
    width: 80px; height: 80px; border-radius: 50%;
    border: 2px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 32px;
    font-family: 'Cormorant Garamond', serif; font-size: 36px; color: var(--gold);
  }
`;

const PROPERTY_FEATURES = ["Parking", "Pool", "Garden", "Elevator", "Security", "Sea View", "Acropolis View", "Smart Home", "Fireplace", "Terrace", "Storage", "Concierge"];

function AddListingPage({ setPage, user }) {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [vrOption, setVrOption] = useState("have");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    title: "", location: "", area: "", neighborhood: "",
    price: "", type: "Apartment", beds: "", baths: "", sqm: "",
    description: "", vrUrl: "", energyClass: "A", yearBuilt: "",
    floor: "", totalFloors: "",
  });

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleImageDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    const files = Array.from(e.dataTransfer?.files || e.target.files || []);
    files.forEach(file => {
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        setImages(prev => [...prev, { url, file, name: file.name }]);
      }
    });
  };

  const toggleFeature = (f) => setSelectedFeatures(prev =>
    prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
  );

  const handleSubmit = async () => {
    setSubmitting(true);
    const listing = {
      ...form, features: selectedFeatures,
      realtor_id: user?.id || "user_realtor",
      realtor_name: user?.name || "Nikos Papadopoulos",
      status: "pending_review",
      vr_status: form.vrUrl ? "live" : "no_tour",
      images: images.map(i => i.url),
      views: 0, inquiries: 0,
    };
    await delay(1200);
    supabase.from("listings").insert(listing);
    PROPERTIES.push({
      id: PROPERTIES.length + 10,
      title: listing.title || "New Listing",
      location: `${listing.neighborhood || listing.area}, Athens`,
      price: listing.price ? `€${Number(listing.price).toLocaleString()}` : "Price on request",
      beds: parseInt(listing.beds) || 0,
      baths: parseInt(listing.baths) || 0,
      area: parseInt(listing.sqm) || 0,
      type: listing.type,
      img: images[0]?.url || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      img2: images[1]?.url || "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      agent: user?.name || "Nikos Papadopoulos",
      agentInitials: user?.initials || "NP",
      desc: listing.description,
      vrUrl: listing.vrUrl || "https://my.matterport.com/show/?m=SxQL3iGyoDo",
      features: selectedFeatures,
    });
    setSubmitting(false);
    setDone(true);
  };

  const steps = ["Details", "Photos", "VR Tour", "Features", "Review"];

  if (done) return (
    <div className="page">
      <div className="add-listing-page">
        <div className="listing-success">
          <div className="success-ring">◆</div>
          <h1 className="section-title" style={{ marginBottom: 12 }}>Listing Submitted</h1>
          <p style={{ fontSize: 15, color: "var(--text-muted)", fontWeight: 300, marginBottom: 32 }}>
            Your property has been submitted for review. It will go live within 24 hours once our team verifies the listing and VR tour.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn-primary" onClick={() => setPage("dashboard")}>Go to Dashboard</button>
            <button className="btn-outline" onClick={() => { setDone(false); setStep(1); setForm({ title:"",location:"",area:"",neighborhood:"",price:"",type:"Apartment",beds:"",baths:"",sqm:"",description:"",vrUrl:"",energyClass:"A",yearBuilt:"",floor:"",totalFloors:"" }); setImages([]); setSelectedFeatures([]); }}>Add Another</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <style>{addListingCss}</style>
      <div className="add-listing-page">
        <button className="back-btn" onClick={() => setPage("dashboard")}>← Back to Dashboard</button>
        <div className="section-tag">Realtor Portal</div>
        <h1 className="section-title" style={{ marginBottom: 32 }}>Add New Listing</h1>

        <div className="step-indicator">
          {steps.map((s, i) => (
            <><div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className={`step-dot ${step === i+1 ? "active" : step > i+1 ? "done" : ""}`}>{step > i+1 ? "✓" : i+1}</div>
              <div className="step-label">{s}</div>
            </div>
            {i < steps.length - 1 && <div className={`step-line ${step > i+1 ? "done" : ""}`} style={{ marginBottom: 18 }} />}
            </>
          ))}
        </div>

        {step === 1 && (
          <div className="auth-form">
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Listing Title *</label>
                <input className="auth-input" placeholder="e.g. Penthouse Kolonaki" value={form.title} onChange={set("title")} />
              </div>
              <div className="auth-field">
                <label className="auth-label">Property Type</label>
                <select className="auth-input" value={form.type} onChange={set("type")}>
                  {["Apartment","Villa","Penthouse","Loft","Maisonette","Office","Land"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Neighborhood</label>
                <input className="auth-input" placeholder="e.g. Kolonaki" value={form.neighborhood} onChange={set("neighborhood")} />
              </div>
              <div className="auth-field">
                <label className="auth-label">Area / Region</label>
                <input className="auth-input" placeholder="e.g. Central Athens" value={form.area} onChange={set("area")} />
              </div>
            </div>
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Price (€) *</label>
                <input className="auth-input" type="number" placeholder="850000" value={form.price} onChange={set("price")} />
              </div>
              <div className="auth-field">
                <label className="auth-label">Size (m²) *</label>
                <input className="auth-input" type="number" placeholder="120" value={form.sqm} onChange={set("sqm")} />
              </div>
            </div>
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Bedrooms</label>
                <input className="auth-input" type="number" placeholder="3" value={form.beds} onChange={set("beds")} />
              </div>
              <div className="auth-field">
                <label className="auth-label">Bathrooms</label>
                <input className="auth-input" type="number" placeholder="2" value={form.baths} onChange={set("baths")} />
              </div>
            </div>
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Floor</label>
                <input className="auth-input" type="number" placeholder="3" value={form.floor} onChange={set("floor")} />
              </div>
              <div className="auth-field">
                <label className="auth-label">Year Built</label>
                <input className="auth-input" type="number" placeholder="2018" value={form.yearBuilt} onChange={set("yearBuilt")} />
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label">Description *</label>
              <textarea className="auth-input" rows={4} placeholder="Describe the property in detail..." style={{ resize: "vertical" }} value={form.description} onChange={set("description")} />
            </div>
            <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => form.title && form.price && setStep(2)} disabled={!form.title || !form.price}>Continue →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className={`upload-zone ${dragOver ? "drag-over" : ""}`}
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleImageDrop}
              onClick={() => document.getElementById("img-upload").click()}
            >
              <div className="upload-icon">◎</div>
              <div className="upload-label">Drag & drop photos or click to browse</div>
              <div className="upload-sub">JPG, PNG, WEBP — up to 20MB per image. First photo will be the cover.</div>
              <input id="img-upload" type="file" multiple accept="image/*" style={{ display: "none" }} onChange={handleImageDrop} />
            </div>
            {images.length > 0 && (
              <div className="img-previews">
                {images.map((img, i) => (
                  <div key={i} className="img-preview">
                    <img src={img.url} alt={img.name} />
                    <button className="img-remove" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}>✕</button>
                    {i === 0 && <div style={{ position: "absolute", bottom: 6, left: 6, background: "var(--gold)", color: "#0a0a0a", fontSize: 10, padding: "3px 8px", borderRadius: 2, letterSpacing: "0.08em" }}>COVER</div>}
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" onClick={() => setStep(3)}>Continue → {images.length > 0 ? `(${images.length} photos)` : "(skip)"}</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 300, marginBottom: 24, lineHeight: 1.6 }}>
              Properties with VR tours receive <span style={{ color: "var(--gold)" }}>3× more inquiries</span> and sell 40% faster. Choose one of the options below.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              <div
                onClick={() => setVrOption("have")}
                style={{
                  background: vrOption === "have" ? "rgba(201,169,110,0.06)" : "var(--dark-2)",
                  border: `1px solid ${vrOption === "have" ? "var(--gold)" : "var(--border)"}`,
                  borderRadius: "var(--radius-lg)", padding: "24px 20px",
                  cursor: "pointer", transition: "all 0.2s", textAlign: "center",
                }}
              >
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, color: "var(--gold)", marginBottom: 10 }}>◎</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "var(--text)", marginBottom: 6 }}>I already have a VR tour</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 300, lineHeight: 1.5 }}>Paste your Matterport link and it goes live instantly on your listing</div>
                {vrOption === "have" && (
                  <div style={{ marginTop: 10, fontSize: 11, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.08em" }}>✓ Selected</div>
                )}
              </div>

              <div
                onClick={() => setVrOption("book")}
                style={{
                  background: vrOption === "book" ? "rgba(201,169,110,0.06)" : "var(--dark-2)",
                  border: `1px solid ${vrOption === "book" ? "var(--gold)" : "var(--border)"}`,
                  borderRadius: "var(--radius-lg)", padding: "24px 20px",
                  cursor: "pointer", transition: "all 0.2s", textAlign: "center",
                }}
              >
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, color: "var(--gold)", marginBottom: 10 }}>◈</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "var(--text)", marginBottom: 6 }}>Book a scan appointment</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 300, lineHeight: 1.5 }}>Our certified Matterport operators come to your property and scan it professionally</div>
                {vrOption === "book" && (
                  <div style={{ marginTop: 10, fontSize: 11, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.08em" }}>✓ Selected</div>
                )}
              </div>
            </div>

            {vrOption === "have" && (
              <div style={{ animation: "fadeIn 0.2s ease" }}>
                <div className="auth-field" style={{ marginBottom: 16 }}>
                  <label className="auth-label">Matterport Tour URL</label>
                  <input
                    className="auth-input"
                    placeholder="https://my.matterport.com/show/?m=DP6XXrqRgWx"
                    value={form.vrUrl}
                    onChange={set("vrUrl")}
                  />
                  <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 6 }}>
                    Find this in your Matterport account → Share → Copy link
                  </div>
                </div>

                {form.vrUrl && form.vrUrl.includes("matterport.com") && (
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 10 }}>
                      ◆ Live Preview
                    </div>
                    <div style={{ width: "100%", aspectRatio: "16/9", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--border-strong)", background: "var(--dark-3)" }}>
                      <iframe
                        src={form.vrUrl}
                        style={{ width: "100%", height: "100%", border: "none" }}
                        allowFullScreen
                        title="VR Tour Preview"
                      />
                    </div>
                    <div style={{ fontSize: 12, color: "#4caf82", marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4caf82", display: "inline-block" }} />
                      Tour detected — this is exactly how it will appear on your listing
                    </div>
                  </div>
                )}

                {form.vrUrl && !form.vrUrl.includes("matterport.com") && (
                  <div style={{ fontSize: 13, color: "#e06060", background: "rgba(220,80,80,0.08)", border: "1px solid rgba(220,80,80,0.2)", borderRadius: "var(--radius)", padding: "10px 14px", marginBottom: 16 }}>
                    URL doesn't look like a Matterport link. Make sure it contains "matterport.com"
                  </div>
                )}
              </div>
            )}

            {vrOption === "book" && (
              <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 12 }}>What happens next</div>
                {[
                  "Your listing is saved as a draft",
                  "You get redirected to book a scan appointment",
                  "Our operator visits your property and scans it",
                  "VR tour goes live on your listing within 24h",
                ].map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
                    <span style={{ minWidth: 20, height: 20, borderRadius: "50%", background: "rgba(201,169,110,0.12)", border: "1px solid var(--border-strong)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "var(--gold)", flexShrink: 0 }}>{i + 1}</span>
                    <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 300, lineHeight: 1.5 }}>{s}</span>
                  </div>
                ))}
                <div style={{ marginTop: 4, fontSize: 12, color: "var(--text-dim)" }}>Scan fee: €59 · Turnaround: 24h · Coverage: All of Attica</div>
              </div>
            )}

            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
              {vrOption === "book" ? (
                <button className="btn-primary" style={{ flex: 1 }} onClick={() => { setStep(4); }}>
                  Save Draft & Book Scan →
                </button>
              ) : (
                <button
                  className="btn-primary"
                  style={{ flex: 1, opacity: !form.vrUrl || !form.vrUrl.includes("matterport.com") ? 0.45 : 1 }}
                  onClick={() => form.vrUrl && form.vrUrl.includes("matterport.com") && setStep(4)}
                >
                  Continue →
                </button>
              )}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="auth-label" style={{ marginBottom: 12 }}>Select all features that apply</div>
            <div className="features-grid">
              {PROPERTY_FEATURES.map(f => (
                <div key={f} className={`feature-toggle ${selectedFeatures.includes(f) ? "on" : ""}`} onClick={() => toggleFeature(f)}>
                  <div className="feature-toggle-box">{selectedFeatures.includes(f) ? "✓" : ""}</div>
                  {f}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button className="btn-outline" onClick={() => setStep(3)}>← Back</button>
              <button className="btn-primary" onClick={() => setStep(5)}>Continue →</button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: 24 }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, color: "var(--text)" }}>{form.title || "Untitled Listing"}</div>
                <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 4 }}>{form.neighborhood}{form.area ? `, ${form.area}` : ""}</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "var(--border)" }}>
                {[
                  ["Price", form.price ? `€${Number(form.price).toLocaleString()}` : "—"],
                  ["Size", form.sqm ? `${form.sqm} m²` : "—"],
                  ["Beds / Baths", `${form.beds||"—"} / ${form.baths||"—"}`],
                  ["Type", form.type],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: "var(--dark-2)", padding: "14px 18px" }}>
                    <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)" }}>{k}</div>
                    <div style={{ fontSize: 16, color: "var(--text)", marginTop: 4, fontFamily: "'Cormorant Garamond', serif" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)" }}>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>Photos: <span style={{ color: "var(--text)" }}>{images.length}</span></div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>VR Tour: <span style={{ color: form.vrUrl ? "#4caf82" : "var(--text-dim)" }}>{form.vrUrl ? "✓ Linked" : "Not added"}</span></div>
                <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Features: <span style={{ color: "var(--text)" }}>{selectedFeatures.join(", ") || "None selected"}</span></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-outline" onClick={() => setStep(4)}>← Back</button>
              <button className="btn-primary" style={{ flex: 1, opacity: submitting ? 0.6 : 1 }} onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Listing for Review"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 3 — MAP VIEW
// ═══════════════════════════════════════════════════════════════════════════════

const mapCss = `
  .map-page { max-width: 100%; height: calc(100vh - 64px); display: grid; grid-template-columns: 420px 1fr; }
  .map-sidebar {
    background: var(--dark-2); border-right: 1px solid var(--border);
    overflow-y: auto; display: flex; flex-direction: column;
  }
  .map-sidebar-header {
    padding: 24px 20px 16px; border-bottom: 1px solid var(--border);
    position: sticky; top: 0; background: var(--dark-2); z-index: 10;
  }
  .map-list { padding: 12px; flex: 1; }
  .map-card {
    display: flex; gap: 14px; padding: 14px;
    border: 1px solid var(--border); border-radius: var(--radius-lg);
    margin-bottom: 10px; cursor: pointer; transition: all 0.15s;
    background: var(--dark-3);
  }
  .map-card:hover, .map-card.active { border-color: var(--border-strong); background: rgba(201,169,110,0.04); }
  .map-card-img { width: 80px; height: 65px; border-radius: var(--radius); object-fit: cover; flex-shrink: 0; }
  .map-card-body { flex: 1; min-width: 0; }
  .map-card-title { font-size: 14px; font-weight: 400; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .map-card-loc { font-size: 12px; color: var(--text-dim); margin-top: 2px; }
  .map-card-price { font-family: 'Cormorant Garamond', serif; font-size: 18px; color: var(--gold-light); margin-top: 4px; }
  .map-card-specs { font-size: 11px; color: var(--text-dim); margin-top: 4px; }
  .map-area {
    background: var(--dark-3); position: relative;
    overflow: hidden; display: flex; align-items: center; justify-content: center;
  }
  .map-svg { width: 100%; height: 100%; }
  .map-pin {
    cursor: pointer; transition: all 0.2s;
  }
  .map-pin:hover .pin-circle { fill: var(--gold-light); }
  .map-pin.active .pin-circle { fill: var(--gold-light); r: 14; }
  .map-tooltip {
    background: var(--dark-2); border: 1px solid var(--border-strong);
    border-radius: var(--radius-lg); padding: 14px 16px;
    position: absolute; pointer-events: none; min-width: 180px;
    transition: all 0.15s;
  }
  .map-controls {
    position: absolute; bottom: 24px; right: 24px;
    display: flex; flex-direction: column; gap: 6px;
  }
  .map-ctrl-btn {
    width: 36px; height: 36px; background: var(--dark-2);
    border: 1px solid var(--border); border-radius: var(--radius);
    color: var(--text-muted); font-size: 18px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }
  .map-ctrl-btn:hover { border-color: var(--border-strong); color: var(--gold); }
  .map-legend {
    position: absolute; top: 16px; right: 16px;
    background: rgba(10,10,10,0.85); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 10px 14px; font-size: 12px;
  }
  .map-legend-item { display: flex; align-items: center; gap: 8px; color: var(--text-muted); margin-bottom: 4px; }
  .map-legend-item:last-child { margin-bottom: 0; }
  @media (max-width: 860px) {
    .map-page { grid-template-columns: 1fr; grid-template-rows: 50vh 1fr; }
    .map-area { height: 50vh; }
  }
`;

// Athens neighborhood coordinates (normalized for SVG viewport)
const MAP_PINS = [
  { id: 1, label: "Kolonaki", x: 310, y: 200, propId: 1 },
  { id: 2, label: "Vouliagmeni", x: 390, y: 420, propId: 2 },
  { id: 3, label: "Psyrri", x: 240, y: 230, propId: 3 },
  { id: 4, label: "Glyfada", x: 360, y: 390, propId: 4 },
  { id: 5, label: "Ekali", x: 280, y: 100, propId: 5 },
  { id: 6, label: "Kifisia", x: 300, y: 130, propId: 6 },
];

function MapPage({ setPage }) {
  const [activePin, setActivePin] = useState(null);
  const [activeCard, setActiveCard] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [tooltip, setTooltip] = useState(null);

  const activeProperty = PROPERTIES.find(p => p.id === (activePin || activeCard));

  return (
    <div className="page" style={{ paddingTop: 64 }}>
      <style>{mapCss}</style>
      <div className="map-page">
        <div className="map-sidebar">
          <div className="map-sidebar-header">
            <div className="section-tag" style={{ margin: 0, marginBottom: 8 }}>Map View</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "var(--text)" }}>
              {PROPERTIES.length} properties in Athens
            </div>
            <input className="filter-input" placeholder="Search neighbourhood..." style={{ width: "100%", marginTop: 12, padding: "9px 14px", fontSize: 13 }} />
          </div>
          <div className="map-list">
            {PROPERTIES.map(p => (
              <div
                key={p.id}
                className={`map-card ${activeCard === p.id ? "active" : ""}`}
                onClick={() => { setActiveCard(p.id); setActivePin(p.id); }}
              >
                <img className="map-card-img" src={p.img} alt={p.title} loading="lazy" />
                <div className="map-card-body">
                  <div className="map-card-title">{p.title}</div>
                  <div className="map-card-loc">📍 {p.location}</div>
                  <div className="map-card-price">{p.price}</div>
                  <div className="map-card-specs">{p.beds} bed · {p.baths} bath · {p.area} m²</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="map-area">
          {/* Stylized Athens SVG map */}
          <svg viewBox="0 0 600 550" className="map-svg" style={{ transform: `scale(${zoom})`, transition: "transform 0.3s" }}>
            {/* Water / sea */}
            <ellipse cx="440" cy="490" rx="220" ry="120" fill="rgba(24,95,165,0.12)" />
            <ellipse cx="420" cy="480" rx="190" ry="100" fill="rgba(24,95,165,0.08)" />

            {/* City grid background blocks */}
            {[...Array(12)].map((_, i) =>
              [...Array(10)].map((_, j) => (
                <rect key={`${i}-${j}`} x={60 + i * 42} y={60 + j * 42} width={38} height={38}
                  fill={`rgba(201,169,110,${Math.random() * 0.025 + 0.01})`}
                  rx="2"
                />
              ))
            )}

            {/* Main roads */}
            <line x1="60" y1="200" x2="540" y2="200" stroke="rgba(201,169,110,0.08)" strokeWidth="6" />
            <line x1="60" y1="300" x2="540" y2="300" stroke="rgba(201,169,110,0.08)" strokeWidth="6" />
            <line x1="200" y1="60" x2="200" y2="540" stroke="rgba(201,169,110,0.08)" strokeWidth="6" />
            <line x1="330" y1="60" x2="330" y2="540" stroke="rgba(201,169,110,0.08)" strokeWidth="6" />

            {/* Acropolis hill */}
            <ellipse cx="270" cy="270" rx="28" ry="22" fill="rgba(201,169,110,0.1)" stroke="rgba(201,169,110,0.2)" strokeWidth="1" />
            <text x="270" y="274" textAnchor="middle" fontSize="9" fill="rgba(201,169,110,0.5)" fontFamily="'DM Sans', sans-serif">Acropolis</text>

            {/* Hymettus */}
            <ellipse cx="420" cy="230" rx="45" ry="80" fill="rgba(76,175,130,0.06)" stroke="rgba(76,175,130,0.1)" strokeWidth="1" />

            {/* Athens label */}
            <text x="270" y="320" textAnchor="middle" fontSize="11" fill="rgba(240,237,232,0.15)" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" letterSpacing="3">ATHENS</text>

            {/* Sea label */}
            <text x="430" y="475" textAnchor="middle" fontSize="11" fill="rgba(24,95,165,0.4)" fontFamily="'Cormorant Garamond', serif" fontStyle="italic">Saronic Gulf</text>

            {/* Property pins */}
            {MAP_PINS.map(pin => {
              const prop = PROPERTIES.find(p => p.id === pin.propId);
              const isActive = activePin === pin.propId;
              return (
                <g key={pin.id} className={`map-pin ${isActive ? "active" : ""}`}
                  onClick={() => { setActivePin(pin.propId); setActiveCard(pin.propId); }}
                  onMouseEnter={() => setTooltip(pin)}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <circle className="pin-circle" cx={pin.x} cy={pin.y} r={isActive ? 14 : 10}
                    fill={isActive ? "#e8d5b0" : "#c9a96e"}
                    stroke="rgba(10,10,10,0.6)" strokeWidth="2"
                  />
                  <text x={pin.x} y={pin.y + 4} textAnchor="middle"
                    fontSize="9" fontWeight="600" fill="#0a0a0a"
                    fontFamily="'DM Sans', sans-serif"
                  >
                    {prop ? prop.price.replace("€", "").replace(",000,000", "M").replace(",000", "k") : ""}
                  </text>
                  <text x={pin.x} y={pin.y + 24} textAnchor="middle"
                    fontSize="9" fill="rgba(201,169,110,0.7)"
                    fontFamily="'DM Sans', sans-serif"
                  >
                    {pin.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Active property preview */}
          {activeProperty && (
            <div style={{
              position: "absolute", bottom: 80, left: "50%", transform: "translateX(-50%)",
              background: "var(--dark-2)", border: "1px solid var(--border-strong)",
              borderRadius: "var(--radius-lg)", padding: "14px 16px",
              display: "flex", gap: 14, alignItems: "center", minWidth: 300,
              cursor: "pointer",
            }} onClick={() => setPage({ name: "detail", id: activeProperty.id })}>
              <img src={activeProperty.img} style={{ width: 60, height: 50, borderRadius: "var(--radius)", objectFit: "cover" }} alt="" />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "var(--text)" }}>{activeProperty.title}</div>
                <div style={{ fontSize: 12, color: "var(--text-dim)" }}>{activeProperty.location}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: "var(--gold-light)", marginTop: 2 }}>{activeProperty.price}</div>
              </div>
              <div style={{ fontSize: 12, color: "var(--gold)", letterSpacing: "0.06em" }}>View →</div>
            </div>
          )}

          {/* Zoom controls */}
          <div className="map-controls">
            <button className="map-ctrl-btn" onClick={() => setZoom(z => Math.min(z + 0.2, 2))}>+</button>
            <button className="map-ctrl-btn" onClick={() => setZoom(1)} style={{ fontSize: 11 }}>↺</button>
            <button className="map-ctrl-btn" onClick={() => setZoom(z => Math.max(z - 0.2, 0.6))}>−</button>
          </div>

          <div className="map-legend">
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-dim)", marginBottom: 6 }}>Legend</div>
            <div className="map-legend-item"><svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="#c9a96e" /></svg>VR Listing</div>
            <div className="map-legend-item"><svg width="12" height="12"><ellipse cx="6" cy="6" rx="6" ry="4" fill="rgba(24,95,165,0.3)" /></svg>Coastline</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 4 — BOOKING UPGRADE (email confirmation + operator assignment)
// ═══════════════════════════════════════════════════════════════════════════════

const OPERATORS = [
  { id: 1, name: "Yiannis Kostopoulos", zone: "Central Athens", available: true, rating: 4.9, jobs: 142 },
  { id: 2, name: "Maria Theodorou", zone: "South Athens & Riviera", available: true, rating: 4.8, jobs: 98 },
  { id: 3, name: "Andreas Nikolaou", zone: "North Athens & Suburbs", available: false, rating: 4.7, jobs: 76 },
  { id: 4, name: "Sofia Papadaki", zone: "All Athens", available: true, rating: 5.0, jobs: 214 },
];

function BookingUpgradedPage({ setPage, user }) {
  const [step, setStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedOperator, setSelectedOperator] = useState(null);
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "", address: "", notes: "", propertyType: "Apartment", sqm: "" });
  const [submitting, setSubmitting] = useState(false);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const startDow = (monthStart.getDay() + 6) % 7;
  const calDays = [];
  for (let i = 0; i < startDow; i++) calDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calDays.push(i);
  const monthName = today.toLocaleString("en-GB", { month: "long", year: "numeric" });

  const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
  const UNAVAILABLE = ["10:00", "14:00"];
  const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  const handleSubmit = async () => {
    setSubmitting(true);
    const booking = {
      user_id: user?.id || "guest",
      realtor_name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      date: `${selectedDay} ${monthName}`,
      time: selectedTime,
      operator_id: selectedOperator,
      operator_name: OPERATORS.find(o => o.id === selectedOperator)?.name || "TBD",
      notes: form.notes,
      status: "confirmed",
      confirmation_number: "VR-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    };
    supabase.from("bookings").insert(booking);
    await delay(1000);
    setSubmitting(false);
    setPage({ name: "booking-confirm-v2", booking });
  };

  return (
    <div className="page">
      <div className="booking-page">
        <button className="back-btn" onClick={() => setPage("dashboard")}>← Back</button>
        <div className="section-tag">Scanning Service</div>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Book a VR Scan</h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)", fontWeight: 300, marginBottom: 32 }}>
          Professional Matterport scanning. Confirmation email sent instantly.
        </p>

        <div className="tabs">
          {["Date & Time", "Property", "Operator", "Confirm"].map((t, i) => (
            <button key={t} className={`tab ${step === i+1 ? "active" : ""}`} onClick={() => step > i+1 && setStep(i+1)}>{i+1}. {t}</button>
          ))}
        </div>

        {step === 1 && (
          <div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>{monthName}</div>
            <div className="cal-grid">
              {DAYS.map(d => <div key={d} className="cal-header">{d}</div>)}
              {calDays.map((d, i) => (
                <div key={i} className={`cal-day ${!d || d < today.getDate() ? "inactive" : ""} ${d === today.getDate() ? "today" : ""} ${d === selectedDay ? "selected" : ""}`}
                  onClick={() => d && d >= today.getDate() && setSelectedDay(d)}>
                  {d || ""}
                </div>
              ))}
            </div>
            {selectedDay && (
              <div style={{ marginTop: 28 }}>
                <div className="form-label" style={{ marginBottom: 10 }}>Available slots — {selectedDay} {monthName.split(" ")[0]}</div>
                <div className="time-slots">
                  {TIME_SLOTS.map(t => (
                    <div key={t} className={`time-slot ${UNAVAILABLE.includes(t) ? "unavailable" : ""} ${selectedTime === t ? "selected" : ""}`}
                      onClick={() => !UNAVAILABLE.includes(t) && setSelectedTime(t)}>{t}</div>
                  ))}
                </div>
              </div>
            )}
            <button className="btn-primary" style={{ marginTop: 24, opacity: selectedDay && selectedTime ? 1 : 0.4 }}
              onClick={() => selectedDay && selectedTime && setStep(2)}>Continue →</button>
          </div>
        )}

        {step === 2 && (
          <div className="auth-form">
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Your Name *</label>
                <input className="auth-input" value={form.name} onChange={set("name")} placeholder="Full name" />
              </div>
              <div className="auth-field">
                <label className="auth-label">Phone *</label>
                <input className="auth-input" value={form.phone} onChange={set("phone")} placeholder="+30 69..." />
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label">Email * (confirmation will be sent here)</label>
              <input className="auth-input" type="email" value={form.email} onChange={set("email")} placeholder="your@email.com" />
            </div>
            <div className="auth-field">
              <label className="auth-label">Property Address *</label>
              <input className="auth-input" value={form.address} onChange={set("address")} placeholder="Street, number, area" />
            </div>
            <div className="form-row">
              <div className="auth-field">
                <label className="auth-label">Property Type</label>
                <select className="auth-input" value={form.propertyType} onChange={set("propertyType")}>
                  {["Apartment","Villa","Penthouse","Loft","Office","Commercial"].map(t=><option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="auth-field">
                <label className="auth-label">Approx. Size (m²)</label>
                <input className="auth-input" type="number" value={form.sqm} onChange={set("sqm")} placeholder="120" />
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label">Access Instructions / Notes</label>
              <textarea className="auth-input" rows={2} value={form.notes} onChange={set("notes")} placeholder="Gate code, parking, contact on arrival..." style={{ resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" onClick={() => form.name && form.email && form.address && setStep(3)} style={{ opacity: form.name && form.email && form.address ? 1 : 0.4 }}>Continue →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 20, fontWeight: 300 }}>
              Choose a certified Matterport operator for your scan. All operators are insured and trained.
            </div>
            {OPERATORS.map(op => (
              <div key={op.id}
                style={{
                  background: selectedOperator === op.id ? "rgba(201,169,110,0.06)" : "var(--dark-2)",
                  border: `1px solid ${selectedOperator === op.id ? "var(--gold)" : "var(--border)"}`,
                  borderRadius: "var(--radius-lg)", padding: "16px 20px", marginBottom: 12,
                  cursor: op.available ? "pointer" : "default",
                  opacity: op.available ? 1 : 0.4, transition: "all 0.15s",
                  display: "flex", alignItems: "center", gap: 16,
                }}
                onClick={() => op.available && setSelectedOperator(op.id)}
              >
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--dark-4)", border: "1px solid var(--border-strong)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "var(--gold)", flexShrink: 0 }}>
                  {op.name.split(" ").map(n=>n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, color: "var(--text)", fontWeight: 400 }}>{op.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>{op.zone} · {op.jobs} scans completed</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, color: "var(--gold)" }}>★ {op.rating}</div>
                  <div style={{ fontSize: 11, color: op.available ? "#4caf82" : "var(--text-dim)", marginTop: 2 }}>{op.available ? "Available" : "Unavailable"}</div>
                </div>
                {selectedOperator === op.id && <div style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#0a0a0a" }}>✓</div>}
              </div>
            ))}
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
              <button className="btn-primary" onClick={() => selectedOperator && setStep(4)} style={{ opacity: selectedOperator ? 1 : 0.4 }}>Continue →</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: 24 }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)" }}>Booking Summary</div>
              {[
                ["Date", `${selectedDay} ${monthName}`],
                ["Time", selectedTime],
                ["Address", form.address],
                ["Type", `${form.propertyType}${form.sqm ? ` — ${form.sqm} m²` : ""}`],
                ["Operator", OPERATORS.find(o => o.id === selectedOperator)?.name],
                ["Your Email", form.email],
                ["Confirmation", "Sent instantly to your email"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 20px", borderBottom: "1px solid var(--border)", fontSize: 14 }}>
                  <span style={{ color: "var(--text-dim)" }}>{k}</span>
                  <span style={{ color: "var(--text)", textAlign: "right", maxWidth: "60%" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(76,175,130,0.06)", border: "1px solid rgba(76,175,130,0.2)", borderRadius: "var(--radius)", padding: "12px 16px", marginBottom: 24, fontSize: 13, color: "#4caf82" }}>
              ✓ A confirmation email will be sent to {form.email} immediately after booking.
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-outline" onClick={() => setStep(3)}>← Back</button>
              <button className="btn-primary" style={{ flex: 1, opacity: submitting ? 0.6 : 1 }} onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Confirming..." : "Confirm Booking"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function BookingConfirmV2Page({ setPage, booking }) {
  const b = booking || {};
  return (
    <div className="page">
      <div className="confirm-page">
        <div className="confirm-icon">✓</div>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Booking Confirmed!</h1>
        {b.confirmation_number && (
          <div style={{ display: "inline-block", background: "rgba(201,169,110,0.1)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius)", padding: "8px 20px", fontSize: 14, color: "var(--gold)", letterSpacing: "0.1em", marginBottom: 24 }}>
            {b.confirmation_number}
          </div>
        )}
        <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.7, fontWeight: 300, marginBottom: 24 }}>
          Your booking is confirmed. A confirmation email has been sent to <span style={{ color: "var(--gold)" }}>{b.email || "your email"}</span> with all the details.
        </p>
        <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24, textAlign: "left", marginBottom: 32 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 16 }}>What's next</div>
          {[
            `Operator ${b.operator_name || "assigned"} will contact you within 2 hours`,
            `Scan scheduled for ${b.date || "your chosen date"} at ${b.time || "your chosen time"}`,
            "Scan takes 45–90 minutes depending on property size",
            "Your VR tour goes live on the platform within 24 hours",
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 12, alignItems: "flex-start" }}>
              <span style={{ minWidth: 22, height: 22, borderRadius: "50%", background: "rgba(201,169,110,0.12)", border: "1px solid var(--border-strong)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "var(--gold)", flexShrink: 0 }}>{i+1}</span>
              <span style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.5, fontWeight: 300 }}>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn-primary" onClick={() => setPage("dashboard")}>Go to Dashboard</button>
          <button className="btn-outline" onClick={() => setPage("listings")}>Browse Listings</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 5 — STRIPE PAYMENTS (mock checkout + billing)
// ═══════════════════════════════════════════════════════════════════════════════

const stripeCss = `
  .checkout-page { max-width: 860px; margin: 0 auto; padding: 60px 40px; }
  .checkout-grid { display: grid; grid-template-columns: 1fr 380px; gap: 40px; align-items: start; }
  .checkout-card { background: var(--dark-2); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
  .checkout-card-header { padding: 16px 20px; border-bottom: 1px solid var(--border); font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); }
  .checkout-card-body { padding: 20px; }
  .card-input-wrap { position: relative; margin-bottom: 16px; }
  .card-input-icon { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); font-size: 13px; color: var(--text-dim); }
  .card-brands { display: flex; gap: 8px; margin-bottom: 20px; }
  .card-brand { background: var(--dark-3); border: 1px solid var(--border); border-radius: 4px; padding: 4px 10px; font-size: 11px; color: var(--text-dim); letter-spacing: 0.04em; }
  .card-brand.active { border-color: var(--border-strong); color: var(--text-muted); }
  .order-line { display: flex; justify-content: space-between; padding: 10px 0; font-size: 14px; border-bottom: 1px solid var(--border); }
  .order-line:last-child { border-bottom: none; }
  .order-total { display: flex; justify-content: space-between; padding: 16px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 22px; }
  .secure-badge { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-dim); margin-top: 16px; }
  .stripe-badge { font-size: 11px; color: var(--text-dim); letter-spacing: 0.04em; }
  .billing-history { margin-top: 40px; }
  .invoice-row { display: flex; align-items: center; gap: 20px; padding: 14px 0; border-bottom: 1px solid var(--border); }
  .invoice-row:last-child { border-bottom: none; }
  .invoice-date { font-size: 13px; color: var(--text-muted); min-width: 100px; }
  .invoice-desc { font-size: 14px; color: var(--text); flex: 1; }
  .invoice-amount { font-family: 'Cormorant Garamond', serif; font-size: 18px; color: var(--gold-light); min-width: 80px; text-align: right; }
  .invoice-status { font-size: 11px; padding: 3px 10px; border-radius: 2px; }
  .invoice-paid { background: rgba(76,175,130,0.12); color: #4caf82; }
  .invoice-pending { background: rgba(201,169,110,0.12); color: var(--gold); }
  @media (max-width: 700px) { .checkout-grid { grid-template-columns: 1fr; } }
`;

const PLAN_PRICES = {
  starter: { name: "Starter", monthly: 49, scans: 1, listings: 3 },
  professional: { name: "Professional", monthly: 129, scans: 3, listings: 15 },
  agency: { name: "Agency", monthly: 349, scans: 10, listings: 999 },
};

function CheckoutPage({ setPage, plan = "professional", user }) {
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState(user?.name || "");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const planInfo = PLAN_PRICES[plan] || PLAN_PRICES.professional;
  const vat = (planInfo.monthly * 0.24).toFixed(2);
  const total = (planInfo.monthly * 1.24).toFixed(2);

  const formatCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? d.slice(0,2)+"/"+d.slice(2) : d; };

  const handlePay = async () => {
    setError("");
    if (cardNum.replace(/\s/g,"").length < 16) { setError("Please enter a valid card number."); return; }
    if (!expiry || expiry.length < 5) { setError("Please enter a valid expiry date."); return; }
    if (!cvv || cvv.length < 3) { setError("Please enter a valid CVV."); return; }
    setProcessing(true);
    await delay(1800);
    const payment = {
      user_id: user?.id || "guest",
      plan, amount: parseFloat(total),
      status: "paid", method: "card",
      last4: cardNum.replace(/\s/g,"").slice(-4),
    };
    supabase.from("payments").insert(payment);
    setProcessing(false);
    setSuccess(true);
  };

  if (success) return (
    <div className="page">
      <div className="confirm-page">
        <div className="confirm-icon">✓</div>
        <h1 className="section-title" style={{ marginBottom: 12 }}>Payment Successful</h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.7, fontWeight: 300, marginBottom: 24 }}>
          Your <span style={{ color: "var(--gold)" }}>{planInfo.name}</span> plan is now active. A receipt has been sent to {user?.email || "your email"}.
        </p>
        <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24, marginBottom: 32, textAlign: "left" }}>
          {[["Plan", planInfo.name], ["Monthly", `€${planInfo.monthly}`], ["VR Scans/month", planInfo.scans === 999 ? "Unlimited" : planInfo.scans], ["Active Listings", planInfo.listings === 999 ? "Unlimited" : planInfo.listings], ["Next billing", "May 1, 2025"]].map(([k,v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)", fontSize: 14 }}>
              <span style={{ color: "var(--text-dim)" }}>{k}</span>
              <span style={{ color: "var(--text)" }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn-primary" onClick={() => setPage("dashboard")}>Go to Dashboard</button>
          <button className="btn-outline" onClick={() => setPage("subscription")}>Manage Plan</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <style>{stripeCss}</style>
      <div className="checkout-page">
        <button className="back-btn" onClick={() => setPage("subscription")}>← Back to Plans</button>
        <div className="section-tag">Secure Checkout</div>
        <h1 className="section-title" style={{ marginBottom: 32 }}>Subscribe to {planInfo.name}</h1>

        <div className="checkout-grid">
          <div>
            <div className="checkout-card">
              <div className="checkout-card-header">Payment Details</div>
              <div className="checkout-card-body">
                <div className="card-brands">
                  {["VISA", "MC", "AMEX"].map(b => <div key={b} className="card-brand active">{b}</div>)}
                </div>
                {error && <div className="auth-error" style={{ marginBottom: 16 }}>{error}</div>}
                <div className="auth-field" style={{ marginBottom: 16 }}>
                  <label className="auth-label">Cardholder Name</label>
                  <input className="auth-input" placeholder="Name as on card" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="auth-field card-input-wrap">
                  <label className="auth-label">Card Number</label>
                  <input className="auth-input" placeholder="1234 5678 9012 3456" value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))} maxLength={19} />
                  <span className="card-input-icon">💳</span>
                </div>
                <div className="form-row">
                  <div className="auth-field">
                    <label className="auth-label">Expiry</label>
                    <input className="auth-input" placeholder="MM/YY" value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} maxLength={5} />
                  </div>
                  <div className="auth-field">
                    <label className="auth-label">CVV</label>
                    <input className="auth-input" placeholder="•••" type="password" value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4} />
                  </div>
                </div>
                <div style={{ height: 1, background: "var(--border)", margin: "20px 0" }} />
                <button className="auth-submit" onClick={handlePay} disabled={processing}>
                  {processing ? "Processing payment..." : `Pay €${total} / month`}
                </button>
                <div className="secure-badge">
                  <span>🔒</span>
                  <span>Secured by Stripe · 256-bit SSL · PCI DSS compliant</span>
                </div>
                <div className="stripe-badge" style={{ marginTop: 8, textAlign: "center" }}>Powered by Stripe</div>
              </div>
            </div>
          </div>

          <div>
            <div className="checkout-card">
              <div className="checkout-card-header">Order Summary</div>
              <div className="checkout-card-body">
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "var(--gold-light)", marginBottom: 16 }}>{planInfo.name} Plan</div>
                <div className="order-line"><span style={{ color: "var(--text-muted)" }}>Monthly subscription</span><span>€{planInfo.monthly}</span></div>
                <div className="order-line"><span style={{ color: "var(--text-muted)" }}>VAT (24% Greek)</span><span>€{vat}</span></div>
                <div className="order-line"><span style={{ color: "var(--text-muted)" }}>VR scans included</span><span>{planInfo.scans === 999 ? "Unlimited" : planInfo.scans + "/mo"}</span></div>
                <div className="order-line"><span style={{ color: "var(--text-muted)" }}>Active listings</span><span>{planInfo.listings === 999 ? "Unlimited" : planInfo.listings}</span></div>
                <div style={{ height: 1, background: "var(--border)", margin: "8px 0" }} />
                <div className="order-total">
                  <span style={{ fontSize: 14, color: "var(--text-muted)", alignSelf: "flex-end", paddingBottom: 4 }}>Total/month</span>
                  <span style={{ color: "var(--gold-light)" }}>€{total}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 12 }}>Billed monthly. Cancel anytime. No setup fee.</div>
              </div>
            </div>

            <div style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "16px 20px", marginTop: 16 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-dim)", marginBottom: 12 }}>Includes</div>
              {[`${planInfo.scans === 999 ? "Unlimited" : planInfo.scans} Matterport VR scan${planInfo.scans > 1 ? "s" : ""}/month`, `Up to ${planInfo.listings === 999 ? "unlimited" : planInfo.listings} active listings`, "Advanced analytics dashboard", "Priority customer support", "Custom VR tour branding"].map(f => (
                <div key={f} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid var(--border)", fontSize: 13, color: "var(--text-muted)" }}>
                  <span style={{ color: "var(--gold)" }}>◆</span> {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="billing-history" style={{ background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", marginTop: 48 }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-dim)" }}>Billing History</div>
          <div style={{ padding: "0 20px" }}>
            {[
              { date: "Apr 1, 2025", desc: "Professional Plan — April", amount: "€159.96", status: "paid" },
              { date: "Mar 1, 2025", desc: "Professional Plan — March", amount: "€159.96", status: "paid" },
              { date: "Feb 1, 2025", desc: "Starter Plan — February", amount: "€60.76", status: "paid" },
            ].map((inv, i) => (
              <div key={i} className="invoice-row">
                <div className="invoice-date">{inv.date}</div>
                <div className="invoice-desc">{inv.desc}</div>
                <div className="invoice-amount">{inv.amount}</div>
                <div className={`invoice-status invoice-${inv.status}`}>{inv.status}</div>
                <button className="row-btn">PDF</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// UPDATED SUBSCRIPTION PAGE — links to checkout
// ═══════════════════════════════════════════════════════════════════════════════

function SubscriptionPageV2({ setPage }) {
  const [current] = useState("professional");

  const plans = [
    { id: "starter", name: "Starter", price: "€49", period: "/month", features: ["Up to 3 active listings", "1 VR scan/month", "Basic analytics", "Email support", "Standard placement"], cta: "Downgrade" },
    { id: "professional", name: "Professional", price: "€129", period: "/month", featured: true, features: ["Up to 15 active listings", "3 VR scans/month", "Advanced analytics", "Priority support", "Featured placement", "Custom tour branding"], cta: "Current Plan" },
    { id: "agency", name: "Agency", price: "€349", period: "/month", features: ["Unlimited listings", "10 VR scans/month", "Full analytics suite", "Dedicated manager", "Homepage feature", "White-label tours", "API access"], cta: "Upgrade" },
  ];

  return (
    <div className="page">
      <div className="sub-page">
        <div className="section-tag">Subscription Management</div>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Your Plan</h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)", fontWeight: 300, marginBottom: 40 }}>Manage your subscription and VR scan credits.</p>

        <div className="current-plan-bar">
          <div>
            <div style={{ fontSize: 12, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Current Plan</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "var(--gold-light)", marginTop: 4 }}>Professional</div>
          </div>
          <div style={{ height: 48, width: 1, background: "var(--border)" }} />
          <div className="usage-bar-wrap">
            <div className="usage-label"><span>VR Scans Used</span><span>2 / 3</span></div>
            <div className="usage-track"><div className="usage-fill" style={{ width: "66%" }} /></div>
          </div>
          <div className="usage-bar-wrap">
            <div className="usage-label"><span>Active Listings</span><span>3 / 15</span></div>
            <div className="usage-track"><div className="usage-fill" style={{ width: "20%" }} /></div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: "var(--text-dim)" }}>Next billing</div>
            <div style={{ fontSize: 15, color: "var(--text)", marginTop: 4 }}>May 1, 2025</div>
          </div>
        </div>

        <div className="plan-cards">
          {plans.map(plan => (
            <div key={plan.id} className={`plan-card ${plan.featured ? "featured" : ""}`}>
              {plan.featured && <div className="plan-badge">Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "12px 0" }}>
                <div className="plan-price">{plan.price}</div>
                <div className="plan-period">{plan.period}</div>
              </div>
              <div className="plan-features">
                {plan.features.map(f => (
                  <div key={f} className="plan-feature"><span className="check">◆</span><span style={{ fontSize: 13 }}>{f}</span></div>
                ))}
              </div>
              <button
                onClick={() => plan.id !== current && setPage({ name: "checkout", plan: plan.id })}
                style={{
                  width: "100%", marginTop: 8, fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase",
                  padding: "13px", cursor: plan.id === current ? "default" : "pointer",
                  borderRadius: "var(--radius)",
                  background: plan.id === current ? "transparent" : "var(--gold)",
                  color: plan.id === current ? "var(--gold)" : "#0a0a0a",
                  border: plan.id === current ? "1px solid var(--border-strong)" : "none",
                  transition: "all 0.2s",
                }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>Need more VR scans this month?</div>
          <p style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 300 }}>Purchase additional scans outside your plan. Each extra scan is €59 and processed within 48h.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            <button className="btn-outline" onClick={() => setPage("booking")}>Book Extra Scan — €59</button>
            <button className="btn-outline" onClick={() => setPage({ name: "checkout", plan: "agency" })}>View Billing History</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// UPDATED DASHBOARD — with "Add Listing" CTA and map link
// ═══════════════════════════════════════════════════════════════════════════════

function DashboardPageV2({ setPage, user }) {
  return (
    <div className="page">
      <div className="dash-page">
        <div className="dash-top">
          <div>
            <div className="section-tag">Realtor Portal</div>
            <h1 className="section-title">VR Portfolio</h1>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
            <button className="btn-outline" onClick={() => setPage("subscription")}>Manage Plan</button>
            <button className="btn-outline" onClick={() => setPage("map")}>Map View</button>
            <button className="btn-primary" onClick={() => setPage("add-listing")}>+ Add Listing</button>
            <button className="btn-outline" onClick={() => setPage("booking")}>Book Scan</button>
          </div>
        </div>

        <div className="dash-metrics">
          <div className="metric-card"><div className="metric-label">Active Listings</div><div className="metric-val">3</div><div className="metric-change">↑ +1 this month</div></div>
          <div className="metric-card"><div className="metric-label">Total VR Views</div><div className="metric-val">1,461</div><div className="metric-change">↑ +23% vs last month</div></div>
          <div className="metric-card"><div className="metric-label">Total Inquiries</div><div className="metric-val">21</div><div className="metric-change">↑ +4 this week</div></div>
          <div className="metric-card"><div className="metric-label">Scans Remaining</div><div className="metric-val">1</div><div style={{ fontSize: 12, color: "var(--gold)", marginTop: 4, cursor: "pointer" }} onClick={() => setPage("subscription")}>Professional Plan ↗</div></div>
        </div>

        <div className="listings-table">
          <div className="table-header" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 140px" }}>
            <div>Property</div><div>Price</div><div>VR Views</div><div>Status</div><div>Actions</div>
          </div>
          {REALTOR_LISTINGS.map(listing => (
            <div key={listing.id} className="table-row" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 140px" }}>
              <div><div className="table-prop-name">{listing.title}</div><div className="table-prop-loc">{listing.location}</div></div>
              <div className="table-cell">{listing.price}</div>
              <div className="table-cell">{listing.views.toLocaleString()}</div>
              <div><span className={`status-badge ${listing.status === "active" ? "status-active" : "status-pending"}`}>{listing.status === "active" ? "Live" : "Processing"}</span></div>
              <div className="row-actions">
                <button className="row-btn" onClick={() => setPage({ name: "detail", id: listing.id })}>View</button>
                <button className="row-btn">Edit</button>
                <button className="row-btn" style={{ color: "rgba(220,80,80,0.7)" }}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, background: "var(--dark-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 20 }}>Upcoming Scans</div>
          {[
            { date: "April 25, 2025", time: "10:00", address: "Odos Kifissias 44, Marousi", operator: "Yiannis K." },
            { date: "May 3, 2025", time: "14:00", address: "Odos Voukourestiou 12, Kolonaki", operator: "Pending assignment" }
          ].map((b, i) => (
            <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "12px 0", borderBottom: i === 0 ? "1px solid var(--border)" : "none" }}>
              <div style={{ minWidth: 140 }}>
                <div style={{ fontSize: 14, color: "var(--text)" }}>{b.date}</div>
                <div style={{ fontSize: 12, color: "var(--gold)" }}>{b.time}</div>
              </div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 14, color: "var(--text-muted)" }}>{b.address}</div></div>
              <div style={{ fontSize: 12, color: "var(--text-dim)" }}>Operator: {b.operator}</div>
              <button className="row-btn">Reschedule</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// APP — UPDATED ROUTER
// ═══════════════════════════════════════════════════════════════════════════════

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Restore session on mount + listen for auth changes
  useEffect(() => {
    const init = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: profile } = await supabase.from("profiles").select("*").eq("id", session.user.id).single();
          if (profile) {
            const name = `${profile.first_name || ""} ${profile.last_name || ""}`.trim() || session.user.email.split("@")[0];
            const initials = ((profile.first_name?.[0] || "") + (profile.last_name?.[0] || "")).toUpperCase() || session.user.email[0].toUpperCase();
            setUser({ id: session.user.id, name, email: session.user.email, role: profile.role || "buyer", initials });
          }
        }
      } catch(e) {}
      setAuthReady(true);
    };
    init();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT") { setUser(null); setPage("home"); }
    });
    return () => subscription?.unsubscribe();
  }, []);

  const pageName = typeof page === "object" ? page.name : page;
  const propertyId = typeof page === "object" ? page.id : null;
  const initialRole = typeof page === "object" ? page.role : undefined;
  const checkoutPlan = typeof page === "object" ? page.plan : "professional";
  const bookingData = typeof page === "object" ? page.booking : null;

  const isAuthPage = pageName === "login" || pageName === "signup";

  return (
    <>
      <style>{css}</style>
      <style>{authCss}</style>
      {!isAuthPage && <Nav page={page} setPage={setPage} user={user} setUser={setUser} />}

      {pageName === "home"             && <HomePage setPage={setPage} />}
      {pageName === "listings"         && <ListingsPage setPage={setPage} />}
      {pageName === "map"              && <MapPage setPage={setPage} />}
      {pageName === "detail"           && <DetailPage propertyId={propertyId} setPage={setPage} />}
      {pageName === "booking"          && <BookingUpgradedPage setPage={setPage} user={user} />}
      {pageName === "booking-confirm"  && <BookingConfirmPage setPage={setPage} />}
      {pageName === "booking-confirm-v2" && <BookingConfirmV2Page setPage={setPage} booking={bookingData} />}
      {pageName === "subscription"     && <SubscriptionPageV2 setPage={setPage} />}
      {pageName === "checkout"         && <CheckoutPage setPage={setPage} plan={checkoutPlan} user={user} />}
      {pageName === "dashboard"        && <DashboardPageV2 setPage={setPage} user={user} />}
      {pageName === "add-listing"      && <AddListingPage setPage={setPage} user={user} />}
      {pageName === "login"            && <LoginPage setPage={setPage} setUser={setUser} />}
      {pageName === "signup"           && <SignupPage setPage={setPage} setUser={setUser} initialRole={initialRole} />}
      {pageName === "admin"            && <AdminPage setPage={setPage} user={user} />}
    </>
  );
}
