import { useState } from "react";

/**
 * Guild Talent Pathway Prototype — v3
 * Fixes:
 *   • Employer pre-populated from login (not asked in form); prototype switcher at top
 *   • Pathway journey redesigned as vertical timeline (no overlap)
 *   • Colleague social proof: "X colleagues enrolled" + expandable connect list
 *   • Step 4 chips (timeline, learning style) are now selectable
 *   • Skills expandable with clean show/hide
 *   • Skill tooltips with definitions on hover
 */

// ── Styles ────────────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #F8F2E9; }
    :root {
      --color-orange:     #E7651C;
      --color-orange-lt:  #FDF0E8;
      --color-orange-dk:  #C4521A;
      --color-blue:       #214F9A;
      --color-blue-lt:    #EEF2FA;
      --color-blue-dk:    #1A3E7A;
      --color-green:      #005838;
      --color-green-lt:   #E6F0EC;
      --color-green-dk:   #004429;
      --color-cream:      #F8F2E9;
      --color-offwhite:   #FEFEFD;
      --color-text:       #080808;
      --color-text-muted: #6B7280;
      --color-border:     #E5DDD0;
      --color-divider:    #F0E9DE;
      --color-dark:       #1A1410;
      --font-display:     'Playfair Display', 'ABCArizonaFlare', Georgia, serif;
      --font-body:        'Inter', 'ABCHelveesti', -apple-system, Helvetica, Arial, sans-serif;
      --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-full: 9999px;
      --shadow-card: 0 2px 8px rgba(0,0,0,0.06);
    }
    .btn { font-family: var(--font-body); font-weight: 600; font-size: 14px; border-radius: var(--radius-sm); padding: 10px 20px; cursor: pointer; transition: all 0.15s; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; border: 1.5px solid transparent; }
    .btn-primary { background: var(--color-orange); color: #fff; border-color: var(--color-orange); }
    .btn-primary:hover { background: var(--color-orange-dk); border-color: var(--color-orange-dk); }
    .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
    .btn-outline { background: transparent; color: var(--color-blue); border-color: var(--color-blue); }
    .btn-outline:hover { background: var(--color-blue-lt); }
    .btn-ghost { background: transparent; color: var(--color-text-muted); border-color: var(--color-border); }
    .btn-ghost:hover { background: var(--color-divider); }
    .btn-green { background: var(--color-green); color: #fff; border-color: var(--color-green); }
    .btn-green:hover { background: var(--color-green-dk); }
    .card { background: var(--color-offwhite); border: 1px solid var(--color-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-card); }
    .badge { font-family: var(--font-body); font-size: 11px; font-weight: 700; letter-spacing: 0.4px; padding: 3px 9px; border-radius: var(--radius-full); }
    .badge-orange { background: var(--color-orange-lt); color: var(--color-orange); border: 1px solid #F2C5A0; }
    .badge-blue   { background: var(--color-blue-lt); color: var(--color-blue); border: 1px solid #BCC9E6; }
    .badge-green  { background: var(--color-green-lt); color: var(--color-green); border: 1px solid #A0C4B6; }
    .chip { font-family: var(--font-body); font-size: 13px; font-weight: 500; padding: 10px 14px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); cursor: pointer; background: var(--color-offwhite); color: var(--color-text); transition: all 0.15s; display: flex; align-items: center; gap: 8px; }
    .chip:hover  { border-color: var(--color-orange); }
    .chip.active { border-color: var(--color-orange); background: var(--color-orange-lt); color: var(--color-orange-dk); font-weight: 600; }
    .option-row { font-family: var(--font-body); padding: 14px 16px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); cursor: pointer; background: var(--color-offwhite); transition: all 0.15s; display: flex; align-items: flex-start; gap: 12px; }
    .option-row:hover  { border-color: var(--color-orange); }
    .option-row.active { border-color: var(--color-orange); background: var(--color-orange-lt); }
    select, input { font-family: var(--font-body); font-size: 14px; padding: 10px 14px; border: 1.5px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-offwhite); color: var(--color-text); width: 100%; outline: none; }
    select:focus, input:focus { border-color: var(--color-orange); }
    .tab { font-family: var(--font-body); font-size: 13px; font-weight: 500; padding: 8px 0; cursor: pointer; border-bottom: 2px solid transparent; color: var(--color-text-muted); transition: all 0.15s; flex: 1; text-align: center; background: none; border-top: none; border-left: none; border-right: none; }
    .tab.active { color: var(--color-orange); border-bottom-color: var(--color-orange); font-weight: 600; }
    .divider { border: none; border-top: 1px solid var(--color-divider); margin: 20px 0; }
    h1, h2, h3 { font-family: var(--font-display); }
    p, span, div, button, select, input, li { font-family: var(--font-body); }
    .skill-tag     { font-size: 12px; font-weight: 500; padding: 5px 11px; border-radius: var(--radius-full); background: var(--color-blue-lt); color: var(--color-blue); border: 1px solid #BCC9E6; cursor: default; display: inline-flex; align-items: center; gap: 4px; }
    .skill-tag-hot { background: #FFF4E8; color: var(--color-orange); border: 1px solid #FFCDA0; }
    .radio { width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid var(--color-border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.15s; }
    .radio.active { border-color: var(--color-orange); background: var(--color-orange); }
    .radio-dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; }
    .match-bar { height: 4px; background: var(--color-divider); border-radius: 2px; overflow: hidden; }
    .match-fill-orange { height: 100%; background: var(--color-orange); border-radius: 2px; }
    .match-fill-green  { height: 100%; background: var(--color-green); border-radius: 2px; }
    .notif-card { background: var(--color-offwhite); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 16px; display: flex; gap: 14px; }
    .benefit-callout { background: var(--color-green-lt); border: 1px solid #A0C4B6; border-radius: var(--radius-sm); padding: 8px 12px; font-size: 12px; color: var(--color-green); font-weight: 600; }

    /* Thermometer */
    .therm-wrap  { display: flex; align-items: flex-start; margin-bottom: 28px; }
    .therm-node  { display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
    .therm-dot   { width: 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; transition: all 0.3s; }
    .therm-line  { flex: 1; height: 2px; margin-top: 13px; transition: background 0.3s; min-width: 16px; }
    .therm-label { font-size: 9px; margin-top: 5px; font-weight: 500; text-align: center; max-width: 54px; line-height: 1.3; }

    /* Tooltip */
    .tooltip-wrap { position: relative; display: inline-flex; }
    .tooltip-box  { display: none; position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); background: #1A1410; color: #fff; padding: 10px 12px; border-radius: 8px; font-size: 12px; width: 200px; z-index: 200; line-height: 1.55; text-align: left; pointer-events: none; box-shadow: 0 4px 16px rgba(0,0,0,0.25); white-space: normal; }
    .tooltip-box::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 5px solid transparent; border-top-color: #1A1410; }
    .tooltip-wrap:hover .tooltip-box { display: block; }

    /* Social proof */
    .avatar-stack { display: flex; flex-shrink: 0; }
    .avatar { width: 26px; height: 26px; border-radius: 50%; background: var(--color-blue-lt); border: 2px solid var(--color-offwhite); display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: var(--color-blue); flex-shrink: 0; }
    .avatar + .avatar { margin-left: -8px; }
    .avatar-lg { width: 34px; height: 34px; font-size: 11px; }

    /* Sticky apply bar */
    .apply-bar { position: fixed; bottom: 0; left: 0; right: 0; background: var(--color-offwhite); border-top: 1.5px solid var(--color-border); padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; z-index: 50; box-shadow: 0 -4px 20px rgba(0,0,0,0.10); }

    /* AI banner */
    .ai-banner { background: linear-gradient(135deg, #1A1F3A 0%, #1A3E7A 100%); border-radius: var(--radius-md); padding: 16px 20px; margin-bottom: 20px; color: #fff; }
    .ai-hot-tag { background: rgba(231,101,28,0.25); color: #FFB07C; font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: var(--radius-full); border: 1px solid rgba(231,101,28,0.35); white-space: nowrap; }
    .ai-trending { background: rgba(255,176,124,0.15); color: #FFB07C; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: var(--radius-full); border: 1px solid rgba(255,176,124,0.3); }

    /* Connect list */
    .connect-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; }
    .connect-row + .connect-row { border-top: 1px solid var(--color-divider); }
  `}</style>
);

// ── Data ──────────────────────────────────────────────────────────────────────
const EMPLOYERS = [
  { id: "trinity",  label: "Trinity Health",    hotSkills: ["Clinical Leadership","Health Informatics","Patient Care"],        hotPrograms: ["RN-to-BSN","Healthcare Administration Cert."],             trend: "Clinical leadership and health IT roles are growing 23% at Trinity. RNs with a BSN are promoted 2× faster.", openRoles: 847,  topDisc: "health" },
  { id: "target",   label: "Target",            hotSkills: ["Supply Chain","Data Analytics","Operations Management"],           hotPrograms: ["BS in Supply Chain Management","Data Analytics Certificate"], trend: "Operations and data roles are Target's fastest-growing functions. 68% of director-level ops leads started in stores.", openRoles: 1240, topDisc: "ops" },
  { id: "walmart",  label: "Walmart",           hotSkills: ["Retail Operations","Business Management","Supply Chain"],          hotPrograms: ["BS in Business Administration","Operations Management Certificate"], trend: "Store leaders with a degree advance 40% faster into multi-unit roles.", openRoles: 2100, topDisc: "business" },
  { id: "sutter",   label: "Sutter Health",     hotSkills: ["Clinical Practice","Leadership","Health Policy"],                  hotPrograms: ["RN-to-BSN","MS in Healthcare Administration"],              trend: "Sutter is prioritizing clinical leadership. RN-to-BSN completers fill charge nurse roles 3× faster.", openRoles: 532,  topDisc: "health" },
  { id: "chipotle", label: "Chipotle",          hotSkills: ["Operations Management","Leadership","Business Strategy"],          hotPrograms: ["BS in Business Administration","Leadership Essentials Certificate"], trend: "90%+ of Chipotle field leaders are promoted from within. Business and ops programs are the top advancement paths.", openRoles: 980, topDisc: "business" },
  { id: "other",    label: "Other",             hotSkills: ["Leadership","Data Analytics","Project Management"],                hotPrograms: ["BS in Business Administration","Project Management Certificate"], trend: "Across Guild's network, business, data, and operations programs drive the highest advancement rates.", openRoles: null, topDisc: "business" },
];

const INDUSTRIES = [
  { id: "healthcare", label: "Healthcare",                  emoji: "🏥", roles: ["Registered Nurse","Medical Assistant","Patient Care Technician","Healthcare Administrator","Clinical Staff"] },
  { id: "retail",     label: "Retail & Consumer Goods",     emoji: "🛒", roles: ["Store Associate","Team Lead","Store Manager","Operations Coordinator","Customer Service Rep"] },
  { id: "logistics",  label: "Supply Chain & Logistics",    emoji: "📦", roles: ["Warehouse Associate","Logistics Coordinator","Operations Supervisor","Supply Chain Analyst"] },
  { id: "corporate",  label: "Corporate & Admin",           emoji: "💼", roles: ["Administrative Assistant","HR Coordinator","Project Coordinator","Business Analyst","Office Manager"] },
  { id: "technology", label: "Technology",                  emoji: "💻", roles: ["IT Support Specialist","Software Developer","Data Engineer","Systems Administrator","Technical PM"] },
  { id: "financial",  label: "Financial Services",          emoji: "🏦", roles: ["Bank Teller","Financial Analyst","Loan Officer","Compliance Analyst","Branch Manager"] },
  { id: "education",  label: "Education & Social Services", emoji: "📚", roles: ["Teacher / Educator","School Administrator","Social Worker","Program Coordinator","Counselor"] },
  { id: "government", label: "Government & Nonprofit",      emoji: "🏛", roles: ["Program Manager","Policy Analyst","Community Outreach Coordinator","Operations Coordinator","Grant Manager"] },
];

const GOALS = [
  { id: "advance", label: "Advance in my current field",  sub: "Get promoted or take on more responsibility" },
  { id: "switch",  label: "Transition to a new role",     sub: "Move into a different function or industry" },
  { id: "degree",  label: "Earn a degree",                sub: "Complete a bachelor's or master's for long-term growth" },
  { id: "upskill", label: "Build specific skills",        sub: "Learn something targeted without a full program" },
];

const TIME = [
  { id: "low",    label: "Under 5 hrs / week", sub: "Fits around a busy schedule" },
  { id: "medium", label: "5–10 hrs / week",    sub: "Steady, manageable progress" },
  { id: "high",   label: "10+ hrs / week",     sub: "Ready to accelerate" },
];

const DISCIPLINES = [
  { id: "business", label: "Business & Management",      icon: "💼", skills: ["Leadership","Strategy","Operations","Finance","Decision-Making","Negotiation"] },
  { id: "data",     label: "Data & Analytics",           icon: "📊", skills: ["SQL","Data Visualization","Statistics","Reporting","Python","Machine Learning"] },
  { id: "tech",     label: "Technology & Cybersecurity", icon: "💻", skills: ["Cloud Computing","Network Security","Programming","System Design","DevOps"] },
  { id: "health",   label: "Healthcare & Nursing",       icon: "⚕️",  skills: ["Clinical Practice","Patient Care","Compliance","Evidence-Based Care","Health Policy"] },
  { id: "hr",       label: "Human Resources",            icon: "👥", skills: ["Talent Management","Recruiting","Employee Relations","Compensation","D&I Strategy"] },
  { id: "comms",    label: "Communication & Leadership", icon: "🎯", skills: ["Presentation","Team Management","Conflict Resolution","Executive Presence","Change Management"] },
  { id: "finance",  label: "Finance & Accounting",       icon: "🏦", skills: ["Financial Analysis","Budgeting","Forecasting","Accounting","Risk Management"] },
  { id: "ops",      label: "Operations & Supply Chain",  icon: "⚙️",  skills: ["Process Improvement","Project Management","Lean","Six Sigma","Procurement","Logistics"] },
];

const SKILL_INFO = {
  "Leadership":          "The ability to guide, motivate, and develop a team toward shared goals.",
  "Strategy":            "Planning and decision-making to achieve long-term organizational objectives.",
  "Operations":          "Managing day-to-day processes to ensure efficient business functioning.",
  "Finance":             "Understanding financial statements, budgeting, and resource allocation.",
  "Decision-Making":     "Evaluating options and selecting the best course of action under uncertainty.",
  "Negotiation":         "Reaching mutually beneficial agreements through structured dialogue.",
  "SQL":                 "A language used to query and manage relational databases.",
  "Data Visualization":  "Presenting data insights through charts, dashboards, and visual tools.",
  "Statistics":          "Using mathematical methods to collect, analyze, and interpret data.",
  "Reporting":           "Communicating findings and metrics to stakeholders in clear formats.",
  "Python":              "A versatile programming language widely used in data science and automation.",
  "Machine Learning":    "Training algorithms to make predictions or decisions from data.",
  "Cloud Computing":     "Delivering IT services over the internet — storage, compute, networking.",
  "Network Security":    "Protecting computer networks from unauthorized access and attacks.",
  "Programming":         "Writing code to build software applications and automate tasks.",
  "System Design":       "Architecting scalable, reliable software systems and infrastructure.",
  "DevOps":              "Combining development and operations to accelerate software delivery.",
  "Clinical Practice":   "Hands-on patient care skills and evidence-based clinical techniques.",
  "Patient Care":        "Delivering safe, compassionate, and effective care to patients.",
  "Compliance":          "Adhering to regulatory standards and healthcare laws.",
  "Evidence-Based Care": "Using research and data to guide clinical decision-making.",
  "Health Policy":       "Understanding healthcare regulations, legislation, and system design.",
  "Talent Management":   "Attracting, developing, and retaining top organizational talent.",
  "Recruiting":          "Identifying, sourcing, and hiring the right candidates.",
  "Employee Relations":  "Managing workplace relationships and resolving conflicts.",
  "Compensation":        "Designing and administering fair pay and benefits programs.",
  "D&I Strategy":        "Building equitable, inclusive workplaces that value all backgrounds.",
  "Presentation":        "Communicating ideas clearly and persuasively to an audience.",
  "Team Management":     "Coordinating and motivating a team to achieve shared objectives.",
  "Conflict Resolution": "Addressing and resolving disagreements constructively.",
  "Executive Presence":  "Projecting confidence, credibility, and authority as a leader.",
  "Change Management":   "Guiding people and organizations through transitions effectively.",
  "Financial Analysis":  "Evaluating financial data to inform business decisions.",
  "Budgeting":           "Planning and controlling financial resources against a defined plan.",
  "Forecasting":         "Predicting future financial performance based on data and trends.",
  "Accounting":          "Recording, classifying, and reporting financial transactions.",
  "Risk Management":     "Identifying and mitigating potential threats to an organization.",
  "Process Improvement": "Analyzing and optimizing workflows to increase efficiency.",
  "Project Management":  "Planning, executing, and closing projects on time and on budget.",
  "Lean":                "Eliminating waste and maximizing value in operational processes.",
  "Six Sigma":           "A data-driven methodology for reducing defects and process variation.",
  "Procurement":         "Sourcing and purchasing goods and services for an organization.",
  "Logistics":           "Coordinating the movement and storage of goods across a supply chain.",
};

const PROGRAMS = {
  business: [
    { name: "BS in Business Administration",    partner: "WGU",      type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk", skills: ["Leadership","Finance","Strategy"],                match: 95, top: true, colleagues: ["Sarah K.","Marcus T.","Priya N.","Devon L.","Aisha M."] },
    { name: "Project Management Certificate",   partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "5–8 hrs/wk",  skills: ["Project Management","Negotiation","Decision-Making"], match: 88, colleagues: ["James R.","Ana S."] },
    { name: "MBA",                              partner: "SNHU",      type: "Master's Degree",   duration: "18–24 mo", effort: "15–20 hrs/wk",skills: ["Strategy","Leadership","Finance"],                match: 82, colleagues: ["Tasha M."] },
  ],
  data: [
    { name: "Data Analytics Certificate",       partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "5–10 hrs/wk", skills: ["SQL","Data Visualization","Statistics"],           match: 97, top: true, colleagues: ["Carlos P.","Mei L.","Andre B.","Sam O.","Ingrid F."] },
    { name: "BS in Data Management",            partner: "WGU",       type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk",skills: ["Python","Reporting","Machine Learning"],            match: 89, colleagues: ["Rachel K.","Tom H."] },
    { name: "People Analytics Certificate",     partner: "eCornell",  type: "Certificate",       duration: "2–4 mo",   effort: "4–6 hrs/wk",  skills: ["Statistics","Reporting"],                         match: 78, colleagues: [] },
  ],
  tech: [
    { name: "Cybersecurity Certificate",        partner: "eCornell",  type: "Certificate",       duration: "6–12 mo",  effort: "8–12 hrs/wk", skills: ["Network Security","Risk Management","System Design"],match: 94, top: true, colleagues: ["Jay W.","Nadia C.","Eli R."] },
    { name: "BS in Information Technology",     partner: "WGU",       type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk",skills: ["Cloud Computing","Network Security","Programming"], match: 87, colleagues: ["Brianna T.","Oscar M."] },
    { name: "Cloud Computing Certificate",      partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "5–8 hrs/wk",  skills: ["Cloud Computing","DevOps"],                        match: 81, colleagues: ["Fiona L."] },
  ],
  health: [
    { name: "RN-to-BSN",                        partner: "WGU",       type: "Bachelor's Degree", duration: "12–24 mo", effort: "10–15 hrs/wk",skills: ["Clinical Practice","Evidence-Based Care","Leadership"],match: 95, top: true, colleagues: ["Diana P.","Marcus J.","Keisha T.","Lena H.","Rob S.","Ava N."] },
    { name: "Healthcare Administration Cert.",  partner: "eCornell",  type: "Certificate",       duration: "6–9 mo",   effort: "5–8 hrs/wk",  skills: ["Health Policy","Operations","Compliance"],          match: 88, colleagues: ["Phil D.","Yara O."] },
    { name: "MS in Healthcare Administration",  partner: "SNHU",      type: "Master's Degree",   duration: "24–36 mo", effort: "12–18 hrs/wk",skills: ["Strategy","Finance","Leadership"],                  match: 83, colleagues: ["Carol B."] },
  ],
  hr: [
    { name: "HR Management Certificate",        partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "4–8 hrs/wk",  skills: ["Talent Management","Recruiting","Compensation"],    match: 93, top: true, colleagues: ["Toni A.","Greg S.","Nora P."] },
    { name: "BS in Human Resource Management",  partner: "SNHU",      type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk",skills: ["Employee Relations","D&I Strategy","Compensation"], match: 86, colleagues: ["Kim J.","Luis R."] },
    { name: "D&I Certificate",                  partner: "eCornell",  type: "Certificate",       duration: "2–4 mo",   effort: "4–6 hrs/wk",  skills: ["D&I Strategy"],                                    match: 79, colleagues: [] },
  ],
  comms: [
    { name: "Leadership Essentials Certificate",partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "4–6 hrs/wk",  skills: ["Presentation","Team Management","Leadership"],      match: 92, top: true, colleagues: ["Maya C.","David F.","Zoe R."] },
    { name: "BA in Communication",              partner: "SNHU",      type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk",skills: ["Presentation","Change Management","Strategy"],      match: 85, colleagues: ["Ben A."] },
    { name: "Executive Leadership Certificate", partner: "eCornell",  type: "Certificate",       duration: "6–9 mo",   effort: "6–10 hrs/wk", skills: ["Executive Presence","Change Management"],          match: 80, colleagues: ["Iris M.","Clark N."] },
  ],
  finance: [
    { name: "Financial Analysis Certificate",   partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "5–8 hrs/wk",  skills: ["Financial Analysis","Forecasting"],                 match: 94, top: true, colleagues: ["Hana S.","Patrick O.","Vera L."] },
    { name: "BS in Accounting",                 partner: "WGU",       type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk",skills: ["Accounting","Budgeting","Risk Management"],          match: 87, colleagues: ["Raj M.","Emily T."] },
    { name: "MBA – Finance",                    partner: "SNHU",      type: "Master's Degree",   duration: "18–24 mo", effort: "15–20 hrs/wk",skills: ["Finance","Strategy"],                               match: 81, colleagues: [] },
  ],
  ops: [
    { name: "Operations Management Certificate",partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "4–8 hrs/wk",  skills: ["Lean","Six Sigma","Process Improvement"],           match: 93, top: true, colleagues: ["Nina B.","Tyler G.","Jasmine P.","Kwame A."] },
    { name: "BS in Supply Chain Management",    partner: "SNHU",      type: "Bachelor's Degree", duration: "24–36 mo", effort: "10–15 hrs/wk",skills: ["Logistics","Procurement","Operations"],              match: 86, colleagues: ["Selena R.","Ian C."] },
    { name: "Project Management Certificate",   partner: "eCornell",  type: "Certificate",       duration: "3–6 mo",   effort: "5–8 hrs/wk",  skills: ["Project Management","Risk Management"],            match: 80, colleagues: ["Dara W."] },
  ],
};

const ROLE_INFO = {
  "Charge Nurse":              { salary: "$75k–$90k/yr",   desc: "Supervises a nursing unit, coordinates staff and patient care." },
  "Nurse Manager":             { salary: "$85k–$110k/yr",  desc: "Manages nursing staff and department operations." },
  "Director of Nursing":       { salary: "$110k–$150k/yr", desc: "Senior leader overseeing all nursing operations across a facility." },
  "Healthcare Administrator":  { salary: "$65k–$95k/yr",   desc: "Manages business operations of a healthcare facility or system." },
  "District Manager":          { salary: "$80k–$120k/yr",  desc: "Oversees multiple retail locations and drives regional performance." },
  "Regional Manager":          { salary: "$100k–$140k/yr", desc: "Sets strategy and manages a region of stores or service areas." },
  "VP of Retail Ops":          { salary: "$130k–$180k/yr", desc: "Executive leading retail operations company-wide." },
  "Area Manager":              { salary: "$70k–$100k/yr",  desc: "Manages several locations within a geographic territory." },
  "Store Manager":             { salary: "$50k–$75k/yr",   desc: "Runs day-to-day store operations and leads the store team." },
  "Operations Supervisor":     { salary: "$55k–$80k/yr",   desc: "Oversees daily warehouse or logistics operations and staff." },
  "Logistics Manager":         { salary: "$75k–$110k/yr",  desc: "Manages end-to-end supply chain and transportation." },
  "Supply Chain Lead":         { salary: "$80k–$115k/yr",  desc: "Leads optimization and vendor management across the supply chain." },
  "HR Manager":                { salary: "$75k–$100k/yr",  desc: "Leads HR functions: recruiting, benefits, compliance, and more." },
  "HRBP":                      { salary: "$85k–$115k/yr",  desc: "Partners with leaders to align people strategy with business goals." },
  "Director of People":        { salary: "$110k–$150k/yr", desc: "Shapes culture, talent strategy, and the employee experience." },
  "Senior PM":                 { salary: "$90k–$130k/yr",  desc: "Leads complex projects and guides cross-functional teams." },
  "Program Manager":           { salary: "$100k–$140k/yr", desc: "Manages a portfolio of related projects and strategic initiatives." },
  "Director of PMO":           { salary: "$120k–$160k/yr", desc: "Heads the Project Management Office and sets PM standards." },
  "Business Analyst":          { salary: "$70k–$100k/yr",  desc: "Bridges business needs and technical solutions through analysis." },
  "Senior Analyst":            { salary: "$75k–$105k/yr",  desc: "Conducts advanced analysis to inform business decisions." },
  "Data Analyst":              { salary: "$70k–$100k/yr",  desc: "Transforms data into insights using SQL, dashboards, and statistics." },
  "Strategy Manager":          { salary: "$100k–$140k/yr", desc: "Leads strategic planning and business development efforts." },
  "Operations Manager":        { salary: "$75k–$110k/yr",  desc: "Drives operational efficiency and leads cross-functional teams." },
  "Project Manager":           { salary: "$80k–$115k/yr",  desc: "Plans and executes projects on time, in scope, and on budget." },
  "Manager":                   { salary: "$65k–$95k/yr",   desc: "Leads a team and manages day-to-day departmental operations." },
  "Senior Specialist":         { salary: "$60k–$90k/yr",   desc: "Expert-level contributor with deep domain knowledge." },
  "Team Lead":                 { salary: "$55k–$75k/yr",   desc: "Guides a small team while contributing as an individual." },
  "People & Culture Manager":  { salary: "$80k–$110k/yr",  desc: "Drives engagement, culture, and employee experience programs." },
  "Director":                  { salary: "$110k–$160k/yr", desc: "Senior leader responsible for department strategy and outcomes." },
  "Lead":                      { salary: "$60k–$90k/yr",   desc: "Senior contributor who guides peers and owns complex work." },
  "Subject Matter Expert":     { salary: "$70k–$100k/yr",  desc: "Deep domain expert consulted for specialized knowledge." },
  "Specialist":                { salary: "$55k–$80k/yr",   desc: "Focused expert in a specific function or domain area." },
  "Financial Manager":         { salary: "$100k–$140k/yr", desc: "Oversees financial planning, reporting, and compliance." },
  "Senior Financial Analyst":  { salary: "$85k–$120k/yr",  desc: "Leads financial modeling, forecasting, and strategic analysis." },
  "Policy Analyst":            { salary: "$60k–$90k/yr",   desc: "Researches and develops policy recommendations." },
  "Executive Director":        { salary: "$80k–$130k/yr",  desc: "Leads a nonprofit organization's strategy and operations." },
};

const TARGET_ROLES = {
  advance: {
    "Registered Nurse":    ["Charge Nurse","Nurse Manager","Director of Nursing"],
    "Medical Assistant":   ["Registered Nurse","Healthcare Administrator"],
    "Store Manager":       ["District Manager","Regional Manager","VP of Retail Ops"],
    "Team Lead":           ["Store Manager","Operations Manager","Area Manager"],
    "HR Coordinator":      ["HR Manager","HRBP","Director of People"],
    "Project Coordinator": ["Senior PM","Program Manager","Director of PMO"],
    "Business Analyst":    ["Senior Analyst","Data Analyst","Strategy Manager"],
    "Warehouse Associate": ["Operations Supervisor","Logistics Manager","Supply Chain Lead"],
    "Financial Analyst":   ["Senior Financial Analyst","Financial Manager","Director"],
    default:               ["Manager","Senior Specialist","Team Lead"],
  },
  switch:  { default: ["People & Culture Manager","Operations Manager","Project Manager","Data Analyst"] },
  degree:  { default: ["Senior Manager","Director","Specialist"] },
  upskill: { default: ["Senior Specialist","Lead","Subject Matter Expert"] },
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const getPrograms  = (interests, goal, time) => {
  const seen = new Set(), pool = [];
  interests.forEach(d => (PROGRAMS[d] || []).forEach(p => {
    if (!seen.has(p.name)) { seen.add(p.name); pool.push({ ...p, disc: d }); }
  }));
  if (time === "low")    pool.sort((a) => a.effort.startsWith("10") ? 1 : -1);
  if (goal === "degree") pool.sort((a, b) => (b.type.includes("Degree") ? 1 : 0) - (a.type.includes("Degree") ? 1 : 0));
  return pool.slice(0, 3);
};
const getSkills    = (interests) => [...new Set(interests.flatMap(d => (DISCIPLINES.find(x => x.id === d)?.skills || [])))].slice(0, 10);
const getTargets   = (role, goal) => { const m = TARGET_ROLES[goal] || TARGET_ROLES.advance; return m[role] || m.default; };
const partnerEmoji = (p) => ({ WGU: "🎓", eCornell: "🌿", SNHU: "🏛" }[p] || "📚");

// ── Sub-components ────────────────────────────────────────────────────────────

const THERM_LABELS = ["About You","Your Goals","Interests","Fine-tune","Pathway"];
const ProgressThermometer = ({ step }) => {
  const els = [];
  THERM_LABELS.forEach((label, i) => {
    const idx = i + 1, allDone = step >= 5, completed = allDone || step > idx, current = step === idx && !allDone;
    if (i > 0) els.push(<div key={`l${i}`} className="therm-line" style={{ background: completed ? "var(--color-orange)" : "var(--color-divider)" }} />);
    els.push(
      <div key={label} className="therm-node">
        <div className="therm-dot" style={{ background: completed ? "var(--color-green)" : current ? "var(--color-orange)" : "var(--color-offwhite)", color: (completed || current) ? "#fff" : "var(--color-text-muted)", border: `2px solid ${completed ? "var(--color-green)" : current ? "var(--color-orange)" : "var(--color-border)"}` }}>
          {completed ? "✓" : idx}
        </div>
        <div className="therm-label" style={{ color: allDone ? "var(--color-green)" : current ? "var(--color-orange)" : completed ? "var(--color-green)" : "var(--color-text-muted)", fontWeight: current ? 700 : 400 }}>{label}</div>
      </div>
    );
  });
  return <div className="therm-wrap">{els}</div>;
};

const OptionRow = ({ label, sub, active, onClick, emoji }) => (
  <div className={`option-row${active ? " active" : ""}`} onClick={onClick}>
    {emoji && <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{emoji}</span>}
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: active ? "var(--color-orange-dk)" : "var(--color-text)" }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 2 }}>{sub}</div>}
    </div>
    <div className={`radio${active ? " active" : ""}`}>{active && <div className="radio-dot" />}</div>
  </div>
);

const SkillTag = ({ skill, isHot }) => {
  const info = SKILL_INFO[skill];
  const tag = (
    <span className={`skill-tag${isHot ? " skill-tag-hot" : ""}`}>
      {isHot && "🔥 "}{skill}{info && <span style={{ opacity: 0.45, fontSize: 10, marginLeft: 2 }}>ⓘ</span>}
    </span>
  );
  if (!info) return tag;
  return (
    <div className="tooltip-wrap">
      {tag}
      <div className="tooltip-box">
        {isHot && <div style={{ fontSize: 10, fontWeight: 700, color: "#FFB07C", marginBottom: 3 }}>In demand at your employer</div>}
        {info}
      </div>
    </div>
  );
};

const Tooltip = ({ salary, desc, children }) => (
  <div className="tooltip-wrap">
    {children}
    <div className="tooltip-box">
      <div style={{ fontWeight: 700, color: "#FFB07C", fontSize: 11, marginBottom: 3 }}>{salary}</div>
      <div>{desc}</div>
    </div>
  </div>
);

const ProgramCard = ({ p, empData, onApply, connectOpen, onToggleConnect }) => {
  const isTrending = empData?.hotPrograms?.includes(p.name);
  const totalColleagues = p.colleagues?.length || 0;
  const preview = p.colleagues?.slice(0, 3) || [];

  return (
    <div className="card" style={{ padding: 20, borderColor: p.top ? "var(--color-orange)" : undefined }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {p.top      && <span className="badge badge-orange">Top Match</span>}
        {isTrending && <span className="ai-trending">✨ Trending at your employer</span>}
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
        <div style={{ width: 42, height: 42, borderRadius: "var(--radius-sm)", background: "var(--color-cream)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: "1px solid var(--color-border)" }}>{partnerEmoji(p.partner)}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)", lineHeight: 1.3 }}>{p.name}</div>
          <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 2 }}>{p.partner} · {p.type}</div>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        {p.skills.map(s => <SkillTag key={s} skill={s} isHot={empData?.hotSkills?.includes(s)} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", marginBottom: 14, fontSize: 12, color: "var(--color-text-muted)" }}>
        <span>⏱ {p.duration}</span><span>📅 {p.effort}</span>
      </div>
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--color-text-muted)", marginBottom: 4 }}>
          <span>Pathway match</span>
          <span style={{ fontWeight: 700, color: p.match > 90 ? "var(--color-green)" : "var(--color-orange)" }}>{p.match}%</span>
        </div>
        <div className="match-bar"><div className={p.match > 90 ? "match-fill-green" : "match-fill-orange"} style={{ width: `${p.match}%` }} /></div>
      </div>
      <div className="benefit-callout" style={{ marginBottom: totalColleagues > 0 ? 12 : 14 }}>✓ Covered by your employer education benefit</div>

      {totalColleagues > 0 && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderTop: "1px solid var(--color-divider)" }}>
            <div className="avatar-stack">{preview.map((c, i) => <div key={i} className="avatar">{c[0]}{c.split(" ")[1]?.[0] || ""}</div>)}</div>
            <span style={{ fontSize: 12, color: "var(--color-text-muted)", flex: 1 }}>
              <strong style={{ color: "var(--color-text)" }}>{totalColleagues} colleague{totalColleagues !== 1 ? "s" : ""}</strong> enrolled in this program
            </span>
            <button className="btn btn-outline" style={{ fontSize: 11, padding: "5px 12px" }} onClick={() => onToggleConnect(p.name)}>
              {connectOpen ? "Hide ↑" : "See who →"}
            </button>
          </div>
          {connectOpen && (
            <div style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: 8 }}>
              {p.colleagues.map((c, i) => (
                <div key={i} className="connect-row" style={{ background: i % 2 === 0 ? "var(--color-offwhite)" : "var(--color-cream)" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div className="avatar avatar-lg">{c[0]}{c.split(" ")[1]?.[0] || ""}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>{c}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>Enrolled · {p.partner}</div>
                    </div>
                  </div>
                  <button className="btn btn-outline" style={{ fontSize: 11, padding: "5px 12px" }}>Connect →</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 4 }} onClick={() => onApply(p)}>
        Start Application →
      </button>
    </div>
  );
};

const NotifCard = ({ stage, icon, title, body, cta, color, borderLeft }) => (
  <div className="notif-card" style={{ borderLeft: `3px solid ${borderLeft}` }}>
    <div style={{ width: 38, height: 38, borderRadius: "var(--radius-sm)", background: color + "1A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
    <div style={{ flex: 1 }}>
      <div style={{ marginBottom: 5 }}><span className="badge" style={{ background: color + "1A", color, border: `1px solid ${color}40`, fontSize: 10, padding: "2px 8px", borderRadius: "var(--radius-full)", fontWeight: 700 }}>{stage}</span></div>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)", marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 12, color: "var(--color-text-muted)", lineHeight: 1.55, marginBottom: 10 }}>{body}</div>
      <button className="btn btn-outline" style={{ fontSize: 12, padding: "6px 14px", borderColor: color, color }}>{cta} →</button>
    </div>
  </div>
);

const AIInsightBanner = ({ empData }) => {
  if (!empData) return null;
  return (
    <div className="ai-banner">
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <span style={{ fontSize: 22, flexShrink: 0 }}>✨</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.8, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: 5 }}>AI Insight · {empData.label}{empData.openRoles ? ` · ${empData.openRoles.toLocaleString()} open roles` : ""}</div>
          <div style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.9)", marginBottom: 10 }}>{empData.trend}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>Hot skills:</span>
            {empData.hotSkills.map(s => <span key={s} className="ai-hot-tag">🔥 {s}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

const ApplicationScreen = ({ program, empData, onBack }) => (
  <div>
    <div style={{ background: "var(--color-green-lt)", border: "1px solid #A0C4B6", borderRadius: "var(--radius-md)", padding: "16px 20px", marginBottom: 20, display: "flex", gap: 14, alignItems: "center" }}>
      <div style={{ fontSize: 32 }}>{partnerEmoji(program.partner)}</div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-green)", letterSpacing: 0.6, textTransform: "uppercase", marginBottom: 3 }}>You're applying to</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500, color: "var(--color-text)" }}>{program.name}</div>
        <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 2 }}>{program.partner} · {program.type} · {program.duration}</div>
      </div>
    </div>
    {empData && (
      <div style={{ background: "#FFF4E8", border: "1px solid #FFCDA0", borderRadius: "var(--radius-sm)", padding: "10px 14px", marginBottom: 20, fontSize: 12, color: "var(--color-orange-dk)", lineHeight: 1.5 }}>
        ✨ <strong>AI note:</strong> This program aligns with {empData.label}'s current workforce priorities. Completers at your employer have a higher advancement rate.
      </div>
    )}
    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "var(--color-text-muted)", textTransform: "uppercase", marginBottom: 16 }}>What happens next</p>
    {[
      { title: "Application submitted",            desc: "You'll receive a confirmation and be connected with an enrollment counselor.", time: "Today" },
      { title: "Enrollment counselor reaches out", desc: "Your counselor walks through requirements, timelines, and any questions.",    time: "1–2 business days" },
      { title: "Submit enrollment paperwork",      desc: "Academic transcripts (if applicable), employee ID, and program requirements.", time: "Within 1 week" },
      { title: "Classes begin",                    desc: "Start learning at your own pace with full employer benefit coverage.",          time: "Next available term" },
    ].map((s, i, arr) => (
      <div key={i} style={{ display: "flex", gap: 16, paddingBottom: i < arr.length - 1 ? 0 : 16 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--color-orange)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>{i + 1}</div>
          {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: "var(--color-divider)", marginTop: 4, minHeight: 24 }} />}
        </div>
        <div style={{ paddingBottom: i < arr.length - 1 ? 20 : 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)", marginBottom: 3 }}>{s.title}</div>
          <div style={{ fontSize: 12, color: "var(--color-text-muted)", lineHeight: 1.5, marginBottom: 6 }}>{s.desc}</div>
          <span className="badge badge-blue" style={{ fontSize: 10 }}>{s.time}</span>
        </div>
      </div>
    ))}
    <hr style={{ border: "none", borderTop: "1px solid var(--color-divider)", margin: "20px 0" }} />
    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "var(--color-text-muted)", textTransform: "uppercase", marginBottom: 12 }}>What you'll need</p>
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
      {["Work email address","Employee ID (found in Workday)","Unofficial transcripts (if applicable)","Preferred start term"].map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13 }}>
          <span style={{ color: "var(--color-green)", fontWeight: 700, flexShrink: 0 }}>✓</span>{item}
        </div>
      ))}
    </div>
    <div style={{ display: "flex", gap: 12 }}>
      <button className="btn btn-green" style={{ flex: 1, justifyContent: "center" }}>Continue to Application →</button>
      <button className="btn btn-ghost" onClick={onBack}>← Back</button>
    </div>
  </div>
);

// ── Main ──────────────────────────────────────────────────────────────────────
export default function TalentPathway() {
  // Employer is pre-populated from login in production; switcher shown for demo purposes
  const [employer,       setEmployer]      = useState("trinity");
  const [industry,       setIndustry]      = useState("");
  const [role,           setRole]          = useState("");
  const [goal,           setGoal]          = useState("");
  const [time,           setTime]          = useState("");
  const [interests,      setInterests]     = useState([]);
  const [timeline,       setTimeline]      = useState("");
  const [learningStyle,  setLearningStyle] = useState("");
  const [step,           setStep]          = useState(1);
  const [tab,            setTab]           = useState("pathway");
  const [skillsExpanded, setSkillsExp]     = useState(false);
  const [connectOpenFor, setConnectOpen]   = useState(null);
  const [selectedProg,   setSelectedProg]  = useState(null);

  const TOTAL       = 4;
  const selIndustry = INDUSTRIES.find(i => i.id === industry);
  const empData     = EMPLOYERS.find(e => e.id === employer);
  const toggleInt   = (id) => setInterests(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const canNext     = () => step === 1 ? (industry && role) : step === 2 ? (goal && time) : step === 3 ? interests.length > 0 : true;

  const programs  = getPrograms(interests, goal, time);
  const skills    = getSkills(interests);
  const targets   = getTargets(role, goal);
  const topProg   = programs[0];
  const PREVIEW   = 4;

  const handleApply = (prog) => { setSelectedProg(prog); setStep(6); };
  const handleToggleConnect = (name) => setConnectOpen(p => p === name ? null : name);
  const handleReset = () => { setStep(1); setIndustry(""); setRole(""); setGoal(""); setTime(""); setInterests([]); setTimeline(""); setLearningStyle(""); setTab("pathway"); setSkillsExp(false); setConnectOpen(null); };

  const NOTIFS = [
    { stage: "Benefit Activation",   icon: "💡", title: "Your education benefit is ready.",    body: `You have up to $5,250 in tuition support. ${topProg ? `${topProg.name} is your top match — and it's trending at ${empData?.label || "your employer"}.` : "Explore programs matched to your goals."}`,      cta: "Explore programs",    color: "#214F9A", borderLeft: "#214F9A" },
    { stage: "Mid-Program Nudge",    icon: "📈", title: "You're making real progress.",         body: `You're 60% through ${topProg?.name || "your program"} and on pace to finish by September. Keep it up.`,                                                                                                             cta: "View my progress",    color: "#E7651C", borderLeft: "#E7651C" },
    { stage: "Benefit Deadline",     icon: "⏰", title: "Benefit year closes December 15.",     body: `You have $3,200 in unused reimbursement for 2026. Submit before it expires — review takes up to 7 business days.`,                                                                                                    cta: "Submit request",      color: "#1A1410", borderLeft: "#1A1410" },
    { stage: "Re-enrollment Prompt", icon: "🎓", title: "Ready for your next step?",            body: `You completed ${topProg?.name || "your program"} in March. Your benefit renews January 1. ${empData?.hotSkills[0]} is a high-demand skill at ${empData?.label || "your employer"} right now.`,                     cta: "See recommendations", color: "#005838", borderLeft: "#005838" },
  ];

  const SL = (text) => (
    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "var(--color-text-muted)", textTransform: "uppercase", marginBottom: 10 }}>{text}</p>
  );

  return (
    <>
      <FontLoader />

      {/* Employer switcher — demo only, represents login context */}
      <div style={{ background: "var(--color-dark)", padding: "8px 24px", display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>DEMO: Viewing as employee of</span>
        <select value={employer} onChange={e => setEmployer(e.target.value)} style={{ width: "auto", background: "#2A2420", color: "#fff", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "var(--radius-sm)", padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>
          {EMPLOYERS.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
        </select>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>In production this is determined by login</span>
      </div>

      <div style={{ background: "var(--color-cream)", minHeight: "100vh", padding: "24px 16px 100px", fontFamily: "var(--font-body)" }}>

        {/* Header */}
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", paddingBottom: 4 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--color-blue-lt)", border: "1px solid var(--color-blue)", borderRadius: "var(--radius-full)", padding: "4px 14px", marginBottom: 14 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--color-blue)", letterSpacing: 0.4 }}>INTERNAL PROTOTYPE · Guild Talent Pathway</span>
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 500, color: "var(--color-text)", marginBottom: 8, lineHeight: 1.2 }}>Find Your Path</h1>
          <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.6 }}>Personalized learning recommendations powered by your employer's workforce data and Guild's full catalog.</p>
        </div>

        {/* Employer badge */}
        {empData && (
          <div style={{ maxWidth: 680, margin: "12px auto 0", display: "flex", alignItems: "center", gap: 8, background: "var(--color-green-lt)", border: "1px solid #A0C4B6", borderRadius: "var(--radius-sm)", padding: "8px 14px", fontSize: 12 }}>
            <span>🏢</span>
            <span style={{ color: "var(--color-green)", fontWeight: 600 }}>Signed in via {empData.label}</span>
            <span style={{ color: "var(--color-text-muted)", marginLeft: "auto" }}>Benefit: up to $5,250/yr</span>
          </div>
        )}

        {/* Card */}
        <div className="card" style={{ maxWidth: 680, margin: "16px auto 0", padding: "32px 36px" }}>

          {step <= 5 && <ProgressThermometer step={step} />}

          {/* ── Step 1 ── */}
          {step === 1 && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: "var(--color-orange)", textTransform: "uppercase", marginBottom: 6 }}>Step 1 of {TOTAL}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, marginBottom: 6 }}>Where do you work?</h2>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 24, lineHeight: 1.5 }}>Select your industry and current role so we can tailor your pathway.</p>
              {SL("Industry")}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
                {INDUSTRIES.map(i => <OptionRow key={i.id} label={i.label} emoji={i.emoji} active={industry === i.id} onClick={() => { setIndustry(i.id); setRole(""); }} />)}
              </div>
              {selIndustry && (<>
                {SL("Current role")}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {selIndustry.roles.map(r => <OptionRow key={r} label={r} active={role === r} onClick={() => setRole(r)} />)}
                </div>
              </>)}
            </div>
          )}

          {/* ── Step 2 ── */}
          {step === 2 && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: "var(--color-orange)", textTransform: "uppercase", marginBottom: 6 }}>Step 2 of {TOTAL}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, marginBottom: 6 }}>What are you looking for?</h2>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 24, lineHeight: 1.5 }}>Your goal and the time you can commit each week.</p>
              {SL("My main goal")}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {GOALS.map(g => <OptionRow key={g.id} label={g.label} sub={g.sub} active={goal === g.id} onClick={() => setGoal(g.id)} />)}
              </div>
              {SL("Time I can commit weekly")}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {TIME.map(t => <OptionRow key={t.id} label={t.label} sub={t.sub} active={time === t.id} onClick={() => setTime(t.id)} />)}
              </div>
            </div>
          )}

          {/* ── Step 3 ── */}
          {step === 3 && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: "var(--color-orange)", textTransform: "uppercase", marginBottom: 6 }}>Step 3 of {TOTAL}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, marginBottom: 6 }}>What topics interest you?</h2>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 16, lineHeight: 1.5 }}>Select one or more — we'll match skills and programs to each area.</p>
              {empData && (
                <div style={{ background: "#FFF4E8", border: "1px solid #FFCDA0", borderRadius: "var(--radius-sm)", padding: "10px 14px", marginBottom: 16, fontSize: 12, color: "var(--color-orange-dk)", display: "flex", gap: 8 }}>
                  <span>✨</span>
                  <span><strong>AI suggestion:</strong> <strong>{DISCIPLINES.find(d => d.id === empData.topDisc)?.label}</strong> aligns with {empData.label}'s highest-growth roles right now.</span>
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {DISCIPLINES.map(d => {
                  const isRec = empData?.topDisc === d.id;
                  return (
                    <div key={d.id} className={`chip${interests.includes(d.id) ? " active" : ""}`} onClick={() => toggleInt(d.id)} style={{ borderColor: isRec && !interests.includes(d.id) ? "#FFCDA0" : undefined }}>
                      <span style={{ fontSize: 18 }}>{d.icon}</span>
                      <span style={{ flex: 1 }}>{d.label}</span>
                      {isRec && !interests.includes(d.id) && <span style={{ fontSize: 9, color: "var(--color-orange)", fontWeight: 700 }}>✨</span>}
                      {interests.includes(d.id) && <span style={{ color: "var(--color-orange)", fontWeight: 700 }}>✓</span>}
                    </div>
                  );
                })}
              </div>
              {interests.length > 0 && (
                <div style={{ marginTop: 14, background: "var(--color-blue-lt)", border: "1px solid var(--color-blue)", borderRadius: "var(--radius-sm)", padding: "10px 14px", fontSize: 13, color: "var(--color-blue)" }}>
                  <strong>{interests.length} area{interests.length > 1 ? "s" : ""} selected</strong> · {getSkills(interests).slice(0, 4).join(", ")}{skills.length > 4 ? " and more" : ""}
                </div>
              )}
            </div>
          )}

          {/* ── Step 4 ── */}
          {step === 4 && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: "var(--color-orange)", textTransform: "uppercase", marginBottom: 6 }}>Step 4 of {TOTAL} · Optional</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, marginBottom: 6 }}>A few more things</h2>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 24, lineHeight: 1.5 }}>These help us fine-tune your pathway. Skip anything you'd rather not answer.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  {SL("Ideal timeline")}
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {["Under 6 months","1–3 years","No preference"].map(t => (
                      <div key={t} className={`chip${timeline === t ? " active" : ""}`} onClick={() => setTimeline(timeline === t ? "" : t)}>{t}{timeline === t && " ✓"}</div>
                    ))}
                  </div>
                </div>
                <div>
                  {SL("Learning style")}
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {["Self-paced","Instructor-led with cohort","Either works"].map(s => (
                      <div key={s} className={`chip${learningStyle === s ? " active" : ""}`} onClick={() => setLearningStyle(learningStyle === s ? "" : s)}>{s}{learningStyle === s && " ✓"}</div>
                    ))}
                  </div>
                </div>
                <div style={{ background: "var(--color-green-lt)", border: "1px solid #A0C4B6", borderRadius: "var(--radius-md)", padding: 16, fontSize: 13, color: "var(--color-green)" }}>
                  <strong>You're all set.</strong> We have everything we need — hit "See My Pathway" to get your results.
                </div>
              </div>
            </div>
          )}

          {/* ── Step 5: Results ── */}
          {step === 5 && (
            <div>
              <div style={{ background: "var(--color-dark)", borderRadius: "var(--radius-md)", padding: "18px 22px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginBottom: 4, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase" }}>Your pathway</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 400, color: "#fff" }}>{role || "Member"} → {targets[0]}</div>
                  {empData && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Tailored for {empData.label}</div>}
                </div>
                <div style={{ display: "flex", gap: 20 }}>
                  {[["Programs", programs.length], ["Skills", skills.length], ["Benefit", "$5,250"]].map(([label, val]) => (
                    <div key={label} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: "var(--color-orange)" }}>{val}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <AIInsightBanner empData={empData} />

              <div style={{ display: "flex", borderBottom: "1px solid var(--color-border)", marginBottom: 24 }}>
                {[["pathway","🗺  Pathway"],["programs","📚  Programs"],["notifications","🔔  Notifications"]].map(([id, label]) => (
                  <button key={id} className={`tab${tab === id ? " active" : ""}`} onClick={() => setTab(id)}>{label}</button>
                ))}
              </div>

              {/* Pathway tab */}
              {tab === "pathway" && (
                <div>
                  {SL("Your learning journey")}

                  {/* Vertical timeline — replaces broken horizontal nodes */}
                  <div style={{ display: "flex", flexDirection: "column", marginBottom: 24 }}>
                    {[
                      { dot: "var(--color-dark)",   num: "1", label: "Where you are today",   content: <span style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)" }}>{role || "Your role"} <span style={{ fontSize: 12, fontWeight: 400, color: "var(--color-text-muted)" }}>· {INDUSTRIES.find(i => i.id === industry)?.label || "Your industry"}</span></span> },
                      { dot: "var(--color-blue)",   num: "2", label: "Skills to build",        content: (
                        <div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: skills.length > PREVIEW ? 8 : 0 }}>
                            {(skillsExpanded ? skills : skills.slice(0, PREVIEW)).map(s => <SkillTag key={s} skill={s} isHot={empData?.hotSkills?.includes(s)} />)}
                          </div>
                          {skills.length > PREVIEW && (
                            <button className="btn btn-ghost" style={{ fontSize: 11, padding: "4px 12px", marginTop: 6 }} onClick={() => setSkillsExp(!skillsExpanded)}>
                              {skillsExpanded ? "Show less ↑" : `+ ${skills.length - PREVIEW} more skills`}
                            </button>
                          )}
                          {empData && <div style={{ fontSize: 11, color: "var(--color-orange)", marginTop: 8 }}>🔥 = in demand at {empData.label} · hover any skill for definition</div>}
                        </div>
                      )},
                      { dot: "var(--color-orange)",  num: "3", label: "Recommended programs",  content: (
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          {programs.length > 0 ? programs.map(p => (
                            <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: "var(--color-cream)", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-border)", fontSize: 13 }}>
                              <span>{partnerEmoji(p.partner)}</span>
                              <span style={{ fontWeight: 600, flex: 1 }}>{p.name}</span>
                              <span className="badge badge-orange">{p.match}% match</span>
                            </div>
                          )) : <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>Select interests in Step 3 to see programs</span>}
                        </div>
                      )},
                      { dot: "var(--color-green)",   num: "🎯", label: "Where this takes you", content: (
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {targets.map((t, i) => (
                            <Tooltip key={t} salary={ROLE_INFO[t]?.salary || "Salary varies"} desc={ROLE_INFO[t]?.desc || "A growth opportunity aligned with your pathway."}>
                              <div style={{ padding: "8px 14px", borderRadius: "var(--radius-md)", border: `1.5px solid ${i === 0 ? "var(--color-green)" : "var(--color-border)"}`, background: i === 0 ? "var(--color-green-lt)" : "var(--color-offwhite)", color: i === 0 ? "var(--color-green)" : "var(--color-text)", fontSize: 13, fontWeight: i === 0 ? 700 : 400, cursor: "default", display: "flex", alignItems: "center", gap: 5 }}>
                                {t} <span style={{ opacity: 0.4, fontSize: 10 }}>ⓘ</span>
                              </div>
                            </Tooltip>
                          ))}
                        </div>
                      )},
                    ].map(({ dot, num, label, content }, i, arr) => (
                      <div key={label} style={{ display: "flex", gap: 16 }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: dot, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{num}</div>
                          {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: "var(--color-divider)", marginTop: 4, minHeight: 20 }} />}
                        </div>
                        <div style={{ flex: 1, paddingBottom: i < arr.length - 1 ? 24 : 0, paddingTop: 6 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "var(--color-text-muted)", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
                          {content}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Programs tab */}
              {tab === "programs" && (
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "var(--color-text-muted)", textTransform: "uppercase", marginBottom: 16 }}>Recommended programs · {programs.length} matched</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {programs.length > 0
                      ? programs.map(p => <ProgramCard key={p.name} p={p} empData={empData} onApply={handleApply} connectOpen={connectOpenFor === p.name} onToggleConnect={handleToggleConnect} />)
                      : <div style={{ textAlign: "center", padding: 40, color: "var(--color-text-muted)" }}>Select interest areas in Step 3 to see recommendations.</div>}
                  </div>
                </div>
              )}

              {/* Notifications tab */}
              {tab === "notifications" && (
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "var(--color-text-muted)", textTransform: "uppercase", marginBottom: 6 }}>AI-triggered notifications across the member journey</p>
                  <p style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 20, lineHeight: 1.5 }}>Each notification is personalized to the member's employer, enrollment stage, and benefit status — fired automatically, not by calendar.</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {NOTIFS.map(n => <NotifCard key={n.stage} {...n} />)}
                  </div>
                </div>
              )}

              <hr style={{ border: "none", borderTop: "1px solid var(--color-divider)", margin: "20px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <button className="btn btn-ghost" onClick={handleReset}>← Start over</button>
                <span style={{ fontSize: 11, color: "var(--color-text-muted)" }}>Guild Internal Prototype</span>
              </div>
            </div>
          )}

          {/* ── Step 6: Application ── */}
          {step === 6 && selectedProg && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: "var(--color-green)", textTransform: "uppercase", marginBottom: 6 }}>Almost there</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, marginBottom: 20 }}>Let's get you started</h2>
              <ApplicationScreen program={selectedProg} empData={empData} onBack={() => setStep(5)} />
            </div>
          )}

          {/* Navigation */}
          {step <= TOTAL && (
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, paddingTop: 20, borderTop: "1px solid var(--color-divider)" }}>
              <button className="btn btn-ghost" onClick={() => step > 1 && setStep(s => s - 1)} disabled={step === 1}>← Back</button>
              <button className="btn btn-primary" disabled={!canNext()} onClick={() => canNext() && setStep(s => s + 1)}>
                {step === TOTAL ? "See My Pathway →" : "Continue →"}
              </button>
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 14, fontSize: 11, color: "#C0B8AD" }}>
          Programs reflect Guild's catalog structure. Production version connects to live Catalog Atlas + workforce data.
        </div>
      </div>

      {/* Sticky apply bar */}
      {step === 5 && topProg && (
        <div className="apply-bar">
          <div>
            <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 2 }}>Your top match</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}>{topProg.name}</div>
            <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{topProg.partner} · Covered by your benefit</div>
          </div>
          <button className="btn btn-primary" style={{ fontSize: 14, padding: "12px 24px" }} onClick={() => handleApply(topProg)}>
            Start Application →
          </button>
        </div>
      )}
    </>
  );
}
