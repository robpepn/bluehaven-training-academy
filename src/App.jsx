import React, { useState, useMemo } from "react";
import {
  Home, BookOpen, ClipboardCheck, Users, Settings, LogOut,
  ChevronRight, ChevronLeft, CheckCircle2, Circle, Clock,
  Award, FileText, Lock, PlayCircle, AlertCircle, Search,
  Plus, Edit3, Trash2, Eye, Calendar, TrendingUp, BarChart3,
  HardHat, Hammer, Wrench, Droplets, Zap, Layers, Square,
  Construction, ShieldCheck, X, ArrowRight, Star, Filter,
  Compass, DollarSign, Briefcase,
  Phone, Ruler, ShieldAlert, MapPin, AlertTriangle, Camera,
  Database, RefreshCw, ShoppingCart, Mail, FileCheck, GitBranch
} from "lucide-react";
import BH_LOGO_STACKED from "./assets/logo-stacked.png";
import BH_LOGO_ICON from "./assets/logo-icon.png";


// ============ BLUE HAVEN BRAND TOKENS ============
const BRAND = {
  navy: "#0E3D7C",       // Primary deep blue from logo
  blue: "#1B5FAA",       // Mid blue
  lightBlue: "#E8F0FA",  // Pale blue tint
  accent: "#2B8FD9",     // Bright accent
  ink: "#0A1F3D",        // Headlines / dark text
  text: "#1F2937",       // Body
  muted: "#6B7280",      // Secondary text
  bg: "#F7F9FC",         // App background
  surface: "#FFFFFF",    // Cards
  border: "#E5E9F0",     // Borders
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444"
};

// ============ MOCK DATA (will move to Google Sheets) ============
const MOCK_USERS = [
  { id: 1, name: "Tyler Mendez", email: "tyler@bluehaven.com", role: "PM", manager_id: 4 },
  { id: 2, name: "Jordan Reyes", email: "jordan@bluehaven.com", role: "PM", manager_id: 4 },
  { id: 3, name: "Sam Whitfield", email: "sam@bluehaven.com", role: "PM", manager_id: 5 },
  { id: 4, name: "Morgan Bailey", email: "morgan@bluehaven.com", role: "CM", manager_id: 6 },
  { id: 5, name: "Pat Sullivan", email: "pat@bluehaven.com", role: "CM", manager_id: 6 },
  { id: 6, name: "Chris Donovan", email: "chris@bluehaven.com", role: "GM", manager_id: null }
];

const PHASES = [
  // ===== PRE-CONSTRUCTION =====
  { id: "project-sheet", title: "Project Sheet Mastery", icon: BarChart3, est: 60, lessons: 5, items: 0, status: "not_started", progress: 0, group: "Pre-Construction" },
  { id: "plan-review", title: "Plan Review & Layout", icon: FileText, est: 75, lessons: 6, items: 14, status: "in_progress", progress: 45, group: "Pre-Construction" },
  { id: "permits-811", title: "Permits & 811", icon: ShieldCheck, est: 45, lessons: 6, items: 16, status: "not_started", progress: 0, group: "Pre-Construction" },
  { id: "welcome-color", title: "Welcome Email & Color Selection", icon: Briefcase, est: 35, lessons: 3, items: 4, status: "not_started", progress: 0, group: "Pre-Construction" },
  { id: "material-ordering", title: "Material Ordering (Tile, Coping, Equipment)", icon: Layers, est: 40, lessons: 3, items: 6, status: "not_started", progress: 0, group: "Pre-Construction" },

  // ===== CONSTRUCTION =====
  { id: "excavation", title: "Excavation", icon: HardHat, est: 60, lessons: 5, items: 18, status: "not_started", progress: 0, group: "Construction" },
  { id: "steel", title: "Steel", icon: Construction, est: 70, lessons: 5, items: 11, status: "not_started", progress: 0, group: "Construction" },
  { id: "plumb-short", title: "Plumb Short (Pre-Plumb)", icon: Droplets, est: 55, lessons: 4, items: 6, status: "not_started", progress: 0, group: "Construction" },
  { id: "pgi", title: "PGI \u2014 Pre-Gunite Inspection", icon: ShieldCheck, est: 30, lessons: 3, items: 1, status: "not_started", progress: 0, group: "Construction" },
  { id: "gunite", title: "Gunite", icon: Hammer, est: 80, lessons: 6, items: 11, status: "not_started", progress: 0, group: "Construction" },
  { id: "long-plumb-eq", title: "Long Plumb & Equipment Set", icon: Wrench, est: 65, lessons: 5, items: 10, status: "not_started", progress: 0, group: "Construction" },
  { id: "gas-electric", title: "Gas, Underground & Electrical", icon: Zap, est: 70, lessons: 5, items: 9, status: "not_started", progress: 0, group: "Construction" },
  { id: "deck-bonding", title: "Deck Bonding & DBI", icon: Layers, est: 45, lessons: 4, items: 6, status: "not_started", progress: 0, group: "Construction" },
  { id: "tile-coping", title: "Tile & Coping", icon: Square, est: 70, lessons: 5, items: 9, status: "not_started", progress: 0, group: "Construction" },
  { id: "deck-layout", title: "Deck Layout & Pour", icon: Layers, est: 50, lessons: 4, items: 5, status: "not_started", progress: 0, group: "Construction" },
  { id: "pebble", title: "Pebble Prep & Pebble", icon: Droplets, est: 75, lessons: 6, items: 13, status: "not_started", progress: 0, group: "Construction" },

  // ===== CLOSEOUT =====
  { id: "startup-final", title: "Start Up & Final Inspection", icon: Award, est: 55, lessons: 4, items: 11, status: "not_started", progress: 0, group: "Closeout" }
];

// ============ GM ADVANCED TRACK ============
// 52 topics across 6 sections. Placeholders ready to be filled in.
const GM_TRACK = [
  {
    id: "gm-strategy",
    title: "Overall Strategy",
    description: "Company foundation \u2014 history, culture, operating system, and the strategic plan that drives everything.",
    icon: Compass,
    topics: [
      { id: "g101", title: "Company History Overview" },
      { id: "g102", title: "EOS Overview" },
      { id: "g103", title: "Core Values & Core Focus" },
      { id: "g104", title: "Company Culture" },
      { id: "g105", title: "Management Roles" },
      { id: "g106", title: "Staff Introduction" },
      { id: "g107", title: "Current Strategic Plan Overview" },
      { id: "g108", title: "Level 10 Meeting Intro" },
      { id: "g109", title: "Internal Company Communication Procedures" },
      { id: "g110", title: "Customer Experience (CX)" },
      { id: "g111", title: "Monthly Goals" }
    ]
  },
  {
    id: "gm-projectmgmt",
    title: "Project Management",
    description: "How GMs oversee construction operations \u2014 standards, software, schedules, and dispute handling.",
    icon: BookOpen,
    topics: [
      { id: "g201", title: "CRM Training" },
      { id: "g202", title: "CMS Training" },
      { id: "g203", title: "The Perfect Layout" },
      { id: "g204", title: "Google Suite" },
      { id: "g205", title: "Quality Control / Construction Standards" },
      { id: "g206", title: "Checklists" },
      { id: "g207", title: "Change Orders" },
      { id: "g208", title: "Dispute Resolution" },
      { id: "g209", title: "Project Manager Responsibilities" },
      { id: "g210", title: "Change Order Process" },
      { id: "g211", title: "Scheduling Without a Scheduler" },
      { id: "g212", title: "Construction Meetings" },
      { id: "g213", title: "Plan / Contract Overview" },
      { id: "g214", title: "Money Collection" }
    ]
  },
  {
    id: "gm-financial",
    title: "Financial Management",
    description: "GM-level financial discipline \u2014 price books, cost analysis, audits, and portfolio reporting.",
    icon: TrendingUp,
    topics: [
      { id: "g301", title: "Invoice / Packet Review" },
      { id: "g302", title: "Retail Price Book \u2014 Overview & Creation" },
      { id: "g303", title: "Cost Price Book \u2014 Overview & Creation" },
      { id: "g304", title: "Invoice Audit to Estimate" },
      { id: "g305", title: "Estimate vs. Actual" },
      { id: "g306", title: "Money Sheet" },
      { id: "g307", title: "Subcontractor Scoring System" },
      { id: "g308", title: "Deposits" },
      { id: "g309", title: "Closed Jobs Report" }
    ]
  },
  {
    id: "gm-comp",
    title: "Compensation",
    description: "How Blue Haven structures pay \u2014 commissions, performance programs, and bonuses.",
    icon: Award,
    topics: [
      { id: "g401", title: "Commission Rates" },
      { id: "g402", title: "Over / Under Program" },
      { id: "g403", title: "Performance Bonus" }
    ]
  },
  {
    id: "gm-sales",
    title: "Sales Process",
    description: "The full sales pipeline from incoming lead through signed contract and order processing.",
    icon: Users,
    topics: [
      { id: "g501", title: "Incoming Lead \u2014 Qualifying" },
      { id: "g502", title: "Establish Relationship" },
      { id: "g503", title: "Share Information" },
      { id: "g504", title: "Establish Need" },
      { id: "g505", title: "Qualifying" },
      { id: "g506", title: "Design" },
      { id: "g507", title: "Negotiation" },
      { id: "g508", title: "Signing the Contract" },
      { id: "g509", title: "Order Processing" }
    ]
  },
  {
    id: "gm-paperwork",
    title: "Paperwork Requirements",
    description: "Required documentation at every stage \u2014 from sales breakdown through municipal signoffs.",
    icon: FileText,
    topics: [
      { id: "g601", title: "Sales Breakdown" },
      { id: "g602", title: "Site Plan" },
      { id: "g603", title: "Pool Plan" },
      { id: "g604", title: "Design Signoffs" },
      { id: "g605", title: "City / County Paper Signoffs" },
      { id: "g606", title: "PHTA / ANSI Safety Codes (Barriers, Suction Entrapment)" }
    ]
  }
];

// Helper: get total topic count and approx time for a GM section
const gmSectionStats = (section) => ({
  count: section.topics.length,
  estMin: section.topics.length * 12 // placeholder estimate
});

// Module 1 full content (Plan Review & Layout)
const MODULE_PLAN_REVIEW = {
  id: "plan-review",
  title: "Plan Review & Layout",
  description: "Every great pool starts before the first shovel. This module covers reading and understanding construction plans, contract verification, and proper site layout \u2014 the foundation of every successful Blue Haven project.",
  estimatedMinutes: 75,
  lessons: [
    {
      id: "L1",
      title: "Why the Plan Comes First",
      duration: 8,
      content: [
        { type: "p", text: "Every issue you'll face on a Blue Haven job site can usually be traced back to one of three things: a plan that wasn't read, a plan that was misread, or details that didn't match between the plan and the contract. The work to prevent these issues happens before mobilization." },
        { type: "callout", variant: "warn", title: "The cost of skipping plan review", text: "Most change orders, customer disputes, and rework on Blue Haven jobs trace back to PMs not catching plan/contract mismatches in the first 48 hours of project assignment." },
        { type: "p", text: "Your job as PM \u2014 before you ever drive a stake in the ground \u2014 is to know the plan cold, know the contract cold, and confirm they tell the same story." },
        { type: "overview", variant: "intro", items: [
          "What a complete construction document set contains",
          "How to read a Blue Haven pool plan and verify it against the contract",
          "How to handle plan/contract conflicts (order of precedence)",
          "RFIs, submittals, and change orders \u2014 when and how to use each",
          "Site layout: marking the job, photographing every step",
          "Role-specific application for PMs, CMs, and GMs"
        ]}
      ]
    },
    {
      id: "L2",
      title: "Monday Team Reviews",
      duration: 10,
      content: [
        { type: "p", text: "The Monday Meeting is where every active project gets reviewed by the team. This is your chance to flag issues, raise questions, and benefit from the experience of the rest of the team before the issues become problems." },
        { type: "iconlist", tone: "default", items: [
          { icon: FileText, title: "Full plan set", text: "Bring the complete plan set for any job mobilizing this week." },
          { icon: FileCheck, title: "Signed contract", text: "Have the signed contract on hand for verification against the plan." },
          { icon: Camera, title: "Site photos", text: "If you've already done a site visit, bring the photos." },
          { icon: AlertCircle, title: "Open RFIs / questions", text: "Any RFIs or open questions from the homeowner." },
          { icon: ShieldCheck, title: "Permit status", text: "Confirmation of where each project stands in permitting." }
        ]},
        { type: "p", text: "If you walk into Monday Meeting unprepared, the project starts behind schedule before excavation \u2014 because you'll be reactively dealing with issues your team would have caught." }
      ]
    },
    {
      id: "L3",
      title: "Construction Plan \u2014 Understanding the Details",
      duration: 18,
      content: [
        { type: "p", text: "A Blue Haven plan tells you three things: the pool's geometry, where it goes, and how the details get built." },
        { type: "h", text: "What to verify on every plan" },
        { type: "ul", items: [
          "Pool dimensions and shape \u2014 length, width, depth at all transitions",
          "Spa configuration if applicable \u2014 size, spillway, jet count",
          "Equipment pad location and access path",
          "Setbacks from property lines, structures, easements, overhead lines",
          "Elevations \u2014 finish floor, coping, deck, surrounding grade",
          "Water features, fire features, lights",
          "Decking scope \u2014 where it stops, what material",
          "Specific construction details that vary from typical"
        ]},
        { type: "callout", variant: "info", title: "Pro tip", text: "When you spot a detail you don't recognize, write it down and ask in Monday Meeting. \u201CI didn't know\u201D is never a defense once construction starts." }
      ]
    },
    {
      id: "L4",
      title: "Plan & Contract \u2014 Data Matches",
      duration: 12,
      content: [
        { type: "p", text: "The plan and the contract must agree. When they don't, you have to know which one wins and how to resolve the discrepancy \u2014 before excavation." },
        { type: "h", text: "Standard items to cross-check" },
        { type: "ul", items: [
          "Pool size and shape match between plan and contract scope",
          "Spa: included or not, dimensions match",
          "Tile, coping, plaster/pebble selections \u2014 colors and product lines",
          "Decking: square footage, material, color",
          "Equipment package matches what's in the contract",
          "Lights: count, type, color",
          "Water and fire features: count, sizes, materials",
          "Add-ons: heater, salt system, automation, cleaner"
        ]},
        { type: "callout", variant: "danger", title: "If plan and contract disagree", text: "STOP. Document the discrepancy in writing, route to your CM and the sales team for resolution, and do not start work on the affected scope until you have written direction. Acting on assumption is how change orders die and warranty claims are born." }
      ]
    },
    {
      id: "L5",
      title: "Site Layout \u2014 Marking the Job",
      duration: 17,
      content: [
        { type: "p", text: "Once the plan is verified, you go to the site and translate it into reality. Every layout step gets photographed and documented. Photos protect you when memory fails and stories diverge." },
        { type: "h", text: "Layout sequence" },
        { type: "ol", items: [
          "Locate and mark the elevation reference. Photograph it.",
          "Paint the pool location on the ground. Walk it with the homeowner. Get verbal approval and photograph the painted layout.",
          "Mark and photograph the equipment pad location.",
          "Confirm a 6/20 outlet exists within 20 feet of the pool. If not, mark a new outlet location.",
          "Walk the access path. Photograph it. Note tight access, hand-dig requirements, or Dingo grading needs.",
          "Confirm the permit is posted on-site.",
          "Confirm the Blue Haven sign is posted on-site.",
          "Confirm dirt haul: on-site or off-site?",
          "Verify pool is within all setbacks, easements, and clear of overhead lines.",
          "Measure the runs for plumbing, electrical, and gas \u2014 record and photograph."
        ]},
        { type: "callout", variant: "info", title: "Photos = your defense", text: "Every checklist item that calls for a photo must actually have one. \u201CI took it but lost it\u201D is the same as not taking it. Upload to the project file the day of the visit." }
      ]
    },
    {
      id: "L6",
      title: "Role-Specific Application",
      duration: 10,
      content: [
        { type: "h", text: "If you're a PM" },
        { type: "p", text: "You own this phase end-to-end. Plan reviewed, contract verified, site marked, photos uploaded, permit and sign posted. Your CM will audit your work \u2014 make their job easy by being thorough the first time." },
        { type: "h", text: "If you're a CM" },
        { type: "p", text: "Your homeowner kickoff happens here. When you meet the homeowner at the start of the project, you're confirming pool location, walking access, setting expectations on schedule, and signaling that Blue Haven is organized and professional. Audit your PM's photo documentation before this meeting \u2014 you should arrive knowing the layout cold." },
        { type: "h", text: "If you're a GM" },
        { type: "p", text: "Plan/contract mismatches are a sales-construction handoff issue. If you're seeing recurring discrepancies, it's a process issue \u2014 not a PM issue. Track the failure modes and fix the upstream handoff." },
        { type: "overview", variant: "takeaways", items: [
          "Read the plan AND the contract before mobilization \u2014 verify they match.",
          "Specifications outrank drawings; specific notes outrank general notes (per order of precedence).",
          "Verbal agreements have no procedural standing \u2014 every change goes in writing.",
          "Photograph every layout step. The photo IS the record.",
          "RFI everything you don\u2019t understand. Don\u2019t guess.",
          "If plan/contract conflict, stop and escalate \u2014 don\u2019t act on assumption."
        ]}
      ]
    }
  ],
  checklist: [
    { section: "Plan Review", items: [
      "Team review \u2014 Monday Meetings",
      "Construction plan \u2014 Understanding the details",
      "Plan & Contract \u2014 Data matches"
    ]},
    { section: "Layout", items: [
      "Elevation marked onsite and pictured",
      "Pool location painted and approved by HO",
      "EQ location marked and pictured",
      "Outlet location marked (6/20) if outlet not within 20 ft of pool",
      "Access marked and pictured (note tight access, hand-dig, Dingo)",
      "Permit posted",
      "Blue Haven sign posted",
      "Dirt on or off site",
      "Pool is within setbacks, power easements, and overhead lines",
      "Plumbing, Electrical, Gas runs measured"
    ]}
  ],
  quiz: [
    {
      id: "Q1",
      type: "single",
      prompt: "The plan shows a 25 ft long pool. The signed contract scope says 28 ft. Permit is approved at 25 ft. What is the correct first action?",
      choices: [
        "Build to the contract \u2014 the customer paid for 28 ft",
        "Build to the plan \u2014 it matches the permit",
        "Stop, document the discrepancy in writing, and route to CM and sales for written resolution before any layout begins",
        "Ask the homeowner which they'd prefer"
      ],
      correct: 2,
      explanation: "Plan/contract discrepancies are never resolved by guessing or by the PM acting alone. Document, escalate, get written direction. Even if the homeowner has a preference, that doesn't resolve the contract or permit issue."
    },
    {
      id: "Q2",
      type: "single",
      prompt: "When marking the pool location on a job site, the homeowner watches you paint the outline and gives a thumbs-up. What's the next step?",
      choices: [
        "Begin excavation \u2014 you have approval",
        "Photograph the painted layout, document the homeowner's approval, and confirm the photo is uploaded to the project file",
        "Wait for written approval before any further work",
        "Repaint to confirm"
      ],
      correct: 1,
      explanation: "Verbal approval from the homeowner combined with photographic documentation is standard. The photo IS the record. Without the photo, the approval effectively didn't happen for purposes of dispute resolution."
    },
    {
      id: "Q3",
      type: "multi",
      prompt: "Which of the following layout items must be confirmed BEFORE excavation begins? (select all that apply)",
      choices: [
        "Pool location painted and approved by homeowner",
        "Permit posted on-site",
        "Pool is within setbacks and clear of overhead lines",
        "Decking color selection",
        "Equipment pad location marked"
      ],
      correctMulti: [0, 1, 2, 4],
      explanation: "Decking color is a finish-phase decision and does not block excavation. The other four items are all critical pre-excavation gates."
    },
    {
      id: "Q4",
      type: "single",
      prompt: "An outlet is 30 feet from the proposed pool location. According to the checklist, what does the PM need to do?",
      choices: [
        "Nothing \u2014 the pool electrician will handle it",
        "Mark the location for a new 6/20 outlet on-site",
        "Move the pool closer to the existing outlet",
        "Note it for the homeowner to address"
      ],
      correct: 1,
      explanation: "The 6/20 outlet must be within 20 ft of the pool. If not, the PM marks a new outlet location during layout so it's coordinated with the rest of the electrical work."
    },
    {
      id: "Q5",
      type: "single",
      prompt: "True or False: A verbal change to scope from the homeowner during the kickoff visit is binding if both the homeowner and CM agreed to it on-site.",
      choices: ["True", "False"],
      correct: 1,
      explanation: "False. All scope changes require a written, signed change order \u2014 no exceptions. Even if the CM personally heard the agreement, verbal does not create an enforceable change to the contract."
    }
  ]
};

// Module: Project Sheet Mastery
const MODULE_PROJECT_SHEET = {
  id: "project-sheet",
  title: "Project Sheet Mastery",
  description: "The Blue Haven Project Sheet is the operational heartbeat of every job. PMs, CMs, and GMs all read it daily. This module teaches you to read every section, understand the data flow from Buildertrend, and use the sheet to manage your projects.",
  estimatedMinutes: 60,
  lessons: [
    {
      id: "L1",
      title: "Why the Project Sheet Matters",
      duration: 8,
      content: [
        { type: "p", text: "The Project Sheet is a Google Sheet that serves as Blue Haven\u2019s operational dashboard. It pulls some data automatically from Buildertrend and combines it with manually-entered information to give the team a single, shared view of every project at every stage \u2014 from sales pipeline through final inspection." },
        { type: "callout", variant: "info", title: "What the Project Sheet is, and isn\u2019t", text: "It is the operational dashboard. It is NOT the system of record for project execution \u2014 that\u2019s Buildertrend. Photos, daily logs, and project details live in Buildertrend. The sheet is where we see status across the portfolio." },
        { type: "p", text: "Why this matters for you: every Monday Meeting, every CM site visit, every GM strategy conversation references this sheet. You need to be able to open it and immediately understand: where is each project, what\u2019s blocking it, who owns the next move, and what\u2019s coming up." },
        { type: "overview", variant: "intro", items: [
          "Why the Project Sheet matters and what it is (and isn\u2019t)",
          "Sheet structure \u2014 the sections you read every day",
          "Data flow from Buildertrend: what auto-flows, what\u2019s manual",
          "How to read the sheet for your role (PM, CM, GM)",
          "Common mistakes and field discipline standards"
        ]}
      ]
    },
    {
      id: "L2",
      title: "Sheet Structure \u2014 The Tabs You Live In",
      duration: 12,
      content: [
        { type: "p", text: "The Project Sheet has multiple sections, each serving a different purpose. Here\u2019s how to think about each one." },
        { type: "h", text: "Sold Not Started Numbers (top dashboard)" },
        { type: "p", text: "Monthly counters showing how many jobs are at each pre-construction stage: Sales Hold, Sales Ready, Contracts Upcoming, Permitting, Ready to Dig. This is your portfolio pipeline view at a glance." },
        { type: "h", text: "Upcoming Jobs" },
        { type: "p", text: "Pipeline of every sold job not yet under construction. Shows Job Name, Stage, Date, Designer, Amount, Mark Ready timestamp, and Notes. This is where new projects come in and get readied for handoff to PM." },
        { type: "h", text: "Money List" },
        { type: "p", text: "The financial handoff tracker. As contracts get signed, they move through: Estimate in QuickBooks \u2192 Entered on Money List \u2192 Financed (Y/N + Company + Amount) \u2192 Job converted in Buildertrend \u2192 Move to Permitting \u2192 Finished. Each column is a gate; nothing moves forward until the prior column is complete." },
        { type: "h", text: "Permit Hold / In Permitting" },
        { type: "p", text: "Active permitting tracker. Shows Job, Status, PM assigned, Municipality, and a row of date columns: SI Permit, Permit Applied, Permit Received, Layout, 811, Welcome Email, Color Selection, Tile Ordered, Equipment Ordered, Coping Ordered, and Dig Date Projection." },
        { type: "h", text: "Active Construction" },
        { type: "p", text: "The crown jewel \u2014 every active job tracked through every construction phase by date: EXCAVATION, STEEL, GUNITE, PLUMB SHORT, LONG PLUMB, DECK BONDING, DECK LAYOUT, TILE & COPING, DECK, START UP. Each column captures the date the phase happened. The sheet calculates days in current phase and total project duration." }
      ]
    },
    {
      id: "L3",
      title: "Data Flow \u2014 Buildertrend to Project Sheet",
      duration: 12,
      content: [
        { type: "p", text: "Some of the data in the Project Sheet flows automatically from Buildertrend. Some is entered manually by the team. Knowing which is which tells you where to update information and what to trust." },
        { type: "callout", variant: "warn", title: "Hybrid data", text: "Don\u2019t assume the sheet auto-updates everything. If you change something in Buildertrend, verify it appears on the sheet before relying on it. If you change something on the sheet that should have come from Buildertrend, you may be working from a stale field." },
        { type: "h", text: "Typically auto-flowed from Buildertrend" },
        { type: "iconlist", tone: "default", items: [
          { icon: RefreshCw, title: "Job name & contract amount", text: "Flows in when contract is converted in Buildertrend." },
          { icon: RefreshCw, title: "Schedule milestone dates", text: "Populates when phases are marked complete in BT." },
          { icon: RefreshCw, title: "Customer name & address", text: "Pulled from the BT job record." },
          { icon: RefreshCw, title: "PM assignment", text: "Reflects the assigned PM in BT." }
        ]},
        { type: "h", text: "Typically manually maintained on the sheet" },
        { type: "iconlist", tone: "warn", items: [
          { icon: Edit3, title: "Sales pipeline status", text: "Sales Hold, Sales Ready, Contracts Upcoming \u2014 manually moved as deals progress." },
          { icon: DollarSign, title: "Money List financial gates", text: "QB entry, financing details, Move to Permitting \u2014 each gate is a manual check." },
          { icon: ShieldCheck, title: "Permitting milestones & notes", text: "Permit Applied, Permit Received, 811 \u2014 entered as they happen." },
          { icon: ShoppingCart, title: "Material order tracking", text: "Tile, equipment, coping \u2014 dates entered when orders are placed." },
          { icon: Edit3, title: "Status notes & HO communication", text: "Free-text notes summarizing the latest with the homeowner." },
          { icon: Calendar, title: "Dig Date Projection", text: "Updated whenever the projected dig date changes." }
        ]},
        { type: "callout", variant: "info", title: "Pro tip", text: "When a column on the sheet is empty for an active job, it\u2019s your job to figure out: should this auto-populate (and isn\u2019t)? Or should someone manually enter it (and hasn\u2019t)? Either way, that empty cell is a question to ask in Monday Meeting." }
      ]
    },
    {
      id: "L4",
      title: "How to Read the Sheet for Your Role",
      duration: 18,
      content: [
        { type: "h", text: "If you\u2019re a PM" },
        { type: "p", text: "Filter to your name in the PM column. Your jobs are your world. For each job you own, know: what phase it\u2019s in, what the next phase date is, and which checklist items have not been signed off. Update phase dates and notes as work happens \u2014 don\u2019t wait until end of week." },
        { type: "h", text: "If you\u2019re a CM" },
        { type: "p", text: "Filter to PMs that report to you. Use the sheet to plan your site visits: which jobs are about to enter critical phases (PGI, Pre-Plaster Inspection)? Which jobs have been in the same phase too long (a yellow flag)? Which homeowners haven\u2019t had a kickoff meeting yet (a Welcome Email date with no Color Selection date is a clue)?" },
        { type: "callout", variant: "info", title: "CM key questions when reading the sheet", text: "1) Which of my PMs\u2019 jobs are slipping schedule? 2) Which jobs need me at a homeowner milestone (kickoff, Pre-Plaster)? 3) Are my PMs updating the sheet with the same discipline as the best CM\u2019s PMs?" },
        { type: "h", text: "If you\u2019re a GM" },
        { type: "p", text: "You\u2019re looking at the dashboard counters and the Money List. Pipeline strength: how many Sales Ready and Contracts Upcoming? Cash gates: how many jobs are stuck on financing or QB entry? Capacity: how many active construction jobs vs. how many crews? The sheet should answer these in 60 seconds." },
        { type: "h", text: "Reading the Sales Totals widget" },
        { type: "p", text: "Each Designer has MTD (Month-to-Date), YTD (Year-to-Date), and Goal columns. As GM, scan: who\u2019s tracking to goal, who\u2019s ahead, who\u2019s behind. The Goal column is set at start of year and doesn\u2019t move; YTD is the truth-teller." }
      ]
    },
    {
      id: "L5",
      title: "Common Mistakes & Field Discipline",
      duration: 10,
      content: [
        { type: "h", text: "The mistakes that hurt us" },
        { type: "ul", items: [
          "PM doesn\u2019t update the sheet for a week. Suddenly a job that\u2019s been stuck on Tile Ordered for 14 days nobody noticed.",
          "Two people edit the same cell in the same hour, one overwrites the other. Use comments instead of overwriting unless you\u2019re sure.",
          "PM assumes Buildertrend auto-flowed something it didn\u2019t. Verify, don\u2019t assume.",
          "Notes column gets stale. \u201CWaiting on HOA approval\u201D from 3 months ago is not useful \u2014 it should say what we\u2019re doing about it.",
          "Material order columns left blank when materials were actually ordered \u2014 nobody else knows because the sheet didn\u2019t move."
        ]},
        { type: "h", text: "Field discipline standards" },
        { type: "ol", items: [
          "Update your jobs every business day. Same time each day if possible (end of day works for most PMs).",
          "Notes get dated and initialed. \u201C5/8 \u2014 HO confirmed start date \u2014 TM\u201D not just \u201CHO confirmed start date.\u201D",
          "When a phase actually happens, the date goes in that day. Not next week.",
          "When you change a status (e.g., Permit Hold \u2192 In Permitting), check that the corresponding date columns are populated.",
          "If you\u2019re unsure where something belongs, ask in Monday Meeting before guessing."
        ]},
        { type: "callout", variant: "danger", title: "The sheet is a team resource", text: "Bad data on the sheet hurts the entire team \u2014 your CM can\u2019t plan, the GM makes wrong decisions, the next PM can\u2019t cover for you. Treat sheet hygiene as part of your job, not an afterthought." },
        { type: "overview", variant: "takeaways", items: [
          "The Project Sheet is the operational dashboard \u2014 Buildertrend is the system of record.",
          "Some data auto-flows from Buildertrend; some is manual. Know which is which.",
          "Update the sheet every business day. Phase dates go in the day they happen.",
          "Notes get dated and initialed. \u201C5/8 \u2014 HO confirmed \u2014 TM\u201D, not just a fragment.",
          "An empty cell on an active job is a question to ask in Monday Meeting.",
          "Bad sheet hygiene hurts the whole team \u2014 it\u2019s part of the job, not an afterthought."
        ]}
      ]
    }
  ],
  checklist: [
    { section: "Daily Project Sheet Discipline", items: [
      "Updated phase dates for all jobs that progressed today",
      "Notes column has date + initial + status update",
      "Material order columns reflect actual order status",
      "Permitting status columns reflect actual permit status",
      "Empty cells reviewed \u2014 anything missing should auto-flow?",
      "Money List gates current for any new contracts",
      "Dig Date Projection updated if schedule changed"
    ]}
  ],
  quiz: [
    {
      id: "Q1",
      type: "single",
      prompt: "The Project Sheet shows the construction milestone column \u201CSTEEL\u201D for one of your jobs is blank, but you know steel was placed two days ago. What\u2019s the right action?",
      choices: [
        "Wait \u2014 Buildertrend will sync automatically",
        "Verify whether this column auto-flows from Buildertrend; if it does, check Buildertrend; if it doesn\u2019t, enter the date manually",
        "Ignore it \u2014 the sheet is informational",
        "Mark the job as complete"
      ],
      correct: 1,
      explanation: "Some columns auto-flow from Buildertrend, others are manual. Knowing which is which is critical \u2014 if a manual column was missed, the responsibility is yours to fill it in."
    },
    {
      id: "Q2",
      type: "single",
      prompt: "On the Money List, a contract has \u201CEntered on Money List\u201D filled in but \u201CEstimate put in QB\u201D is blank. What does this mean?",
      choices: [
        "The job is ready to start construction",
        "The financial handoff is incomplete \u2014 the QB entry step was skipped or pending",
        "The contract was cancelled",
        "The job has been moved to permitting"
      ],
      correct: 1,
      explanation: "The Money List shows financial handoff gates in sequence. If a later gate is checked but an earlier one isn\u2019t, the process has a gap that must be closed before the job moves further."
    },
    {
      id: "Q3",
      type: "multi",
      prompt: "Which of the following are typical signs of poor Project Sheet hygiene? (select all that apply)",
      choices: [
        "Notes from 3+ months ago with no recent updates",
        "Phase date columns blank for jobs you know progressed",
        "Status changed but corresponding date columns not populated",
        "Material columns left blank when materials were actually ordered",
        "Notes that include date + initials"
      ],
      correctMulti: [0, 1, 2, 3],
      explanation: "Notes with date + initials is GOOD discipline, not bad. The other four are all signs the sheet is being neglected."
    },
    {
      id: "Q4",
      type: "single",
      prompt: "As a CM reviewing the sheet on Monday morning, you notice one of your PMs has three jobs that have been stuck in \u201CTile Ordered\u201D for 11+ days each, with no notes updates. What should you do?",
      choices: [
        "Note it for the next quarterly review",
        "Address it on the spot with the PM \u2014 understand the holdup, document the conversation, set a deadline for resolution",
        "Order the tile yourself",
        "Move the jobs to the next phase to keep them moving"
      ],
      correct: 1,
      explanation: "The CM\u2019s job is to manage PMs and keep projects on track. A pattern of stale jobs is a coaching moment, not something to wait on. Address it directly, document it, and set expectations for resolution."
    },
    {
      id: "Q5",
      type: "single",
      prompt: "True or False: The Project Sheet replaces Buildertrend as the system of record for construction.",
      choices: ["True", "False"],
      correct: 1,
      explanation: "False. Buildertrend is the system of record for construction execution \u2014 photos, daily logs, customer communication, schedule details. The Project Sheet is the operational dashboard that shows status across the whole portfolio."
    },
    {
      id: "Q6",
      type: "single",
      prompt: "On the Sales Totals widget, a Designer\u2019s YTD shows 76 against a Goal of 57. What does this tell a GM?",
      choices: [
        "The Designer is behind goal",
        "The Designer is significantly ahead of goal \u2014 over 130% of pace",
        "The goal needs to be raised next year",
        "Both B and C may be true"
      ],
      correct: 3,
      explanation: "YTD of 76 against a goal of 57 means the Designer is well ahead of pace (133%). Both observations are valid \u2014 this is the kind of pattern a GM looks at to praise performance and recalibrate goals for next year."
    }
  ]
};

// Module: Permits & 811
const MODULE_PERMITS_811 = {
  id: "permits-811",
  title: "Permits & 811",
  description: "Permitting is the longest, least predictable part of every Blue Haven project. Understanding how the permit process works \u2014 what we control, what we don\u2019t, and what gets jobs stuck \u2014 is how you move projects forward. 811 is the federally-required utility marking call that protects the company and the homeowner before any digging happens.",
  estimatedMinutes: 45,
  lessons: [
    {
      id: "L1",
      title: "Why This Phase Owns the Schedule",
      duration: 8,
      content: [
        { type: "p", text: "Of every phase in a Blue Haven project, this one most often determines when the pool actually gets built. We can\u2019t excavate without a permit. We can\u2019t excavate safely without 811. And permitting timelines vary widely across our markets in SC, NC, and GA \u2014 anywhere from a same-day pull to 3+ months depending on the municipality\u2019s backlog, procedures, and whether HOA approval is in the mix." },
        { type: "callout", variant: "warn", title: "Permitting is the schedule", text: "Two identical projects in two different jurisdictions can have wildly different permit timelines. Some municipalities issue permits in days; others routinely take months. When HOA approval is required, add weeks or months on top. Setting realistic expectations with the homeowner at kickoff is critical \u2014 and honest." },
        { type: "p", text: "Your job in this phase: know how your specific municipality works, keep the application moving, keep the homeowner informed, and have everything ready to break ground the day the permit comes back." },
        { type: "overview", variant: "intro", items: [
          "The Blue Haven permitting pipeline \u2014 from Sales Ready to Ready to Dig",
          "What typically goes in a permit package (and why it varies by jurisdiction)",
          "How to read the Permit Hold and In Permitting trackers on the Project Sheet",
          "Common holdups and how to keep projects moving",
          "811 \u2014 why it\u2019s legally required and how the markings work in every state we operate in",
          "What to do (and not do) when a utility gets hit"
        ]}
      ]
    },
    {
      id: "L2",
      title: "The Blue Haven Permit Pipeline",
      duration: 10,
      content: [
        { type: "p", text: "Permitting at Blue Haven follows a defined sequence with handoffs between roles. The Project Sheet tracks every step \u2014 your job is to understand where each project sits and what moves it to the next step." },
        { type: "h", text: "The pipeline stages" },
        { type: "iconlist", tone: "default", items: [
          { icon: Briefcase, title: "Sales Ready", text: "Contract signed. Plan approved. Job is ready to begin the construction handoff." },
          { icon: FileText, title: "Permit Hold", text: "The job is waiting on something to start permitting \u2014 most commonly HOA approval, a homeowner affidavit, or a drainage plan." },
          { icon: RefreshCw, title: "In Permitting", text: "Permit application is being assembled or has been submitted to the municipality." },
          { icon: FileCheck, title: "Permit Applied", text: "Application is in with the municipality. Now we wait." },
          { icon: ShieldCheck, title: "Permit Received", text: "Approved. Permit is in hand and ready to be posted on-site." },
          { icon: HardHat, title: "Ready to Dig", text: "Permit received, 811 called, layout marked, materials ordered. Cleared for excavation." }
        ]},
        { type: "callout", variant: "info", title: "Permit Hold vs. In Permitting", text: "These two columns on the Project Sheet mean different things. Permit Hold = we can\u2019t move forward yet (HOA, HO, design changes). In Permitting = we\u2019re actively moving the application forward. If a job is in Permit Hold for more than 2 weeks without a notes update, that\u2019s a flag." }
      ]
    },
    {
      id: "L3",
      title: "What\u2019s in a Complete Permit Package",
      duration: 12,
      content: [
        { type: "p", text: "Every municipality has its own permit application form and its own list of required documents. Some require nothing more than the basics; others have extensive supplemental requirements. The key skill is not memorizing one jurisdiction\u2019s list \u2014 it\u2019s knowing how to verify what YOUR specific municipality requires before you submit." },
        { type: "callout", variant: "warn", title: "Requirements vary across our SC, NC, and GA markets", text: "Don\u2019t assume a permit package that worked in one city will be accepted in another. Each jurisdiction has its own checklist, fee schedule, and submission method. When in doubt, call the permit office BEFORE submitting \u2014 a 5-minute call saves a 3-week rejection cycle." },
        { type: "h", text: "Standard documents (commonly required across most jurisdictions)" },
        { type: "iconlist", tone: "default", items: [
          { icon: FileText, title: "Permit application form", text: "Municipality-specific. Each jurisdiction has its own form, fee schedule, and submission method." },
          { icon: MapPin, title: "Site plan", text: "Shows the lot, the house, the pool location, setbacks, easements. Stamped if required." },
          { icon: FileText, title: "Pool plan", text: "The construction drawings showing dimensions, elevations, details, equipment layout." },
          { icon: ShieldCheck, title: "PHTA / ANSI compliance docs", text: "Calculations showing compliance with the Residential Energy Code (ANSI/PHTA-15) and Suction Entrapment Avoidance (ANSI/PHTA-7)." },
          { icon: Zap, title: "Electrical bonding & grounding", text: "Demonstration of electrical safety required for most permit approvals." },
          { icon: Wrench, title: "Equipment cut sheets", text: "Pump, heater, filter specifications and certifications." },
          { icon: FileCheck, title: "Engineer-stamped drawings", text: "Required for pool walls exceeding 5 feet in depth, retaining walls, and field-constructed suction outlet assemblies in most jurisdictions." }
        ]},
        { type: "h", text: "Often required (varies by jurisdiction)" },
        { type: "iconlist", tone: "warn", items: [
          { icon: AlertTriangle, title: "HOA / ARB approval letter", text: "Many neighborhoods across our service area require Architectural Review Board approval before the city/county will accept the application." },
          { icon: AlertTriangle, title: "Homeowner affidavit", text: "Some jurisdictions require a notarized HO statement \u2014 check your municipality\u2019s requirements." },
          { icon: AlertTriangle, title: "Drainage / erosion control plan", text: "Some municipalities require these for any new impervious surface. Some require a sealed engineer\u2019s stamp." },
          { icon: AlertTriangle, title: "Specialty inspection requirements", text: "Some jurisdictions require third-party inspectors at your expense \u2014 confirm before quoting." },
          { icon: AlertTriangle, title: "Local code overlays", text: "Some areas have specific requirements (e.g., fencing, setback overlays, environmental constraints) that may force design changes mid-permit." }
        ]},
        { type: "callout", variant: "info", title: "Build the package once, correctly", text: "An incomplete submission gets kicked back \u2014 often with a 2-3 week delay before you can resubmit. Use the municipality\u2019s checklist if they publish one. When in doubt, call the permit office and ask before you submit. Keep a running file of \u201Cwhat each jurisdiction requires\u201D so the team builds institutional knowledge." }
      ]
    },
    {
      id: "L4",
      title: "Reading the Permit Hold Tracker",
      duration: 8,
      content: [
        { type: "p", text: "The Permit Hold section of the Project Sheet is where projects sit waiting on something. As a PM, this is the page you check daily for your assigned jobs. As a CM, this is where you spot projects that are slipping." },
        { type: "h", text: "Columns that matter" },
        { type: "iconlist", tone: "default", items: [
          { icon: Calendar, title: "Date", text: "When the project entered Permit Hold. The longer it\u2019s sat, the more attention it needs." },
          { icon: MapPin, title: "Municipality", text: "Every city and county in our SC, NC, and GA service areas behaves differently. Know yours." },
          { icon: Users, title: "PM assignment", text: "Who owns moving this job forward. If unassigned, that\u2019s a flag." },
          { icon: Edit3, title: "Notes", text: "What\u2019s the actual holdup? \u201CHO working with HOA\u201D from 3 months ago is not enough \u2014 the note should reflect what we\u2019re actively doing about it." }
        ]},
        { type: "h", text: "Patterns that signal a problem" },
        { type: "iconlist", tone: "warn", items: [
          { icon: Clock, title: "Same note for 30+ days", text: "If \u201CWaiting on HOA approval\u201D hasn\u2019t changed in a month, something is stuck. PM or CM needs to escalate." },
          { icon: AlertTriangle, title: "Multiple HOA-related items", text: "If the homeowner is going back and forth with the HOA repeatedly, the design may need to change. Loop in the designer early before more cycles waste time." },
          { icon: AlertTriangle, title: "Local code surprises", text: "Some jurisdictions have specific requirements (fencing, setback overlays, environmental constraints) that surface late and force pool redesigns. Knowing your municipality\u2019s quirks prevents months of wasted time." },
          { icon: AlertTriangle, title: "No notes update for 14+ days", text: "The note field should be touched at least every 2 weeks even if status hasn\u2019t changed. \u201CCalled HO, left message 5/12\u201D shows action." }
        ]},
        { type: "callout", variant: "info", title: "Permit Hold doesn\u2019t mean we wait passively", text: "Even when the holdup is on the homeowner or HOA side, our job is to keep the project moving. Recommend that paperwork get started early. Provide affidavit templates. Connect the HO with the designer for revisions. Stalled projects on this list are revenue we haven\u2019t earned yet." }
      ]
    },
    {
      id: "L5",
      title: "811 \u2014 Call Before You Dig",
      duration: 10,
      content: [
        { type: "p", text: "811 is a free service. It is also federal law. Since 1984, every state has required pool contractors to notify utility companies before digging so they can mark underground utilities. The contractor can be held legally liable if utilities aren\u2019t marked or if the markings are ignored." },
        { type: "h", text: "How 811 works" },
        { type: "iconlist", tone: "default", items: [
          { icon: Phone, title: "Call 811 or submit online", text: "Place the request 2-3 business days before the planned dig date. Provide the address and the area to be marked." },
          { icon: MapPin, title: "Utilities visit and mark", text: "Each utility (gas, electric, water, sewer, communications) sends a locator. Each marks their lines using standardized colors." },
          { icon: Calendar, title: "Markings have an expiration", text: "Markings are typically valid for 14-30 days depending on the state. If the dig is delayed beyond that, call again." },
          { icon: Camera, title: "Photograph the markings", text: "On the day of the dig. The paint fades or gets disturbed \u2014 the photo is your record." }
        ]},
        { type: "h", text: "The standardized utility marking colors" },
        { type: "iconlist", tone: "danger", items: [
          { icon: AlertTriangle, title: "RED", text: "Electric power lines, cables, conduit, lighting cables." },
          { icon: AlertTriangle, title: "YELLOW", text: "Gas, oil, steam, petroleum, gaseous materials." },
          { icon: AlertTriangle, title: "ORANGE", text: "Communication, alarm or signal lines, cables, conduit \u2014 includes fiber optic." },
          { icon: AlertTriangle, title: "BLUE", text: "Potable water." },
          { icon: AlertTriangle, title: "GREEN", text: "Sewers and drain lines." },
          { icon: AlertTriangle, title: "PURPLE", text: "Reclaimed water, irrigation, slurry." },
          { icon: AlertTriangle, title: "PINK", text: "Temporary survey markings." },
          { icon: AlertTriangle, title: "WHITE", text: "Proposed excavation (what WE mark to show where we plan to dig)." }
        ]},
        { type: "callout", variant: "warn", title: "Paint is a guide, not gospel", text: "Utility markings can be inaccurate. The C201 standard: treat the paint stripe as a convenient reference and hand-dig within 18\" either side of any marking until you visually confirm the line. Equipment-dig only outside that 18\" zone." }
      ]
    },
    {
      id: "L6",
      title: "If You Hit a Utility \u2014 What Actually Happens",
      duration: 7,
      content: [
        { type: "p", text: "It happens. Even with 811 called and the painting done correctly, utilities get hit. How the next 30 minutes go determines whether this becomes a $500 problem or a $50,000 one." },
        { type: "h", text: "Immediate response" },
        { type: "iconlist", tone: "danger", items: [
          { icon: AlertTriangle, title: "Gas line struck \u2014 EVACUATE", text: "Stop work immediately. Evacuate everyone from the site, including the homeowner and neighbors. Call 911. Then call the gas company. Do not turn anything on or off \u2014 sparks ignite gas." },
          { icon: AlertTriangle, title: "Electrical line struck \u2014 STAY CLEAR", text: "Do not touch any equipment, vehicles, or the operator if they\u2019re in contact with energized equipment. Call 911 and the utility. Keep everyone back until utility crews say it\u2019s safe." },
          { icon: Droplets, title: "Water / sewer line struck", text: "Stop work. Notify the utility \u2014 they shut off service to prevent further damage. Document the strike with photos." },
          { icon: AlertCircle, title: "Communications / fiber line", text: "Stop work. Call the utility. Fiber optic lines can cost tens of thousands to repair \u2014 do not pull on or further damage the cable trying to assess it." }
        ]},
        { type: "h", text: "After the immediate threat is handled" },
        { type: "iconlist", tone: "warn", items: [
          { icon: Phone, title: "Call your CM immediately", text: "This is a CM-level event. Don\u2019t wait until end of day." },
          { icon: Camera, title: "Photograph everything", text: "The strike location, the markings (or lack of them), the equipment position, the surrounding area." },
          { icon: FileText, title: "Document the timeline", text: "When 811 was called, when markings were placed, when work started, when the strike occurred. The 811 ticket is your defense." },
          { icon: Edit3, title: "Update the Project Sheet", text: "Notes column: date + initials + what happened. Don\u2019t hide it. CMs and GMs need to know." }
        ]},
        { type: "callout", variant: "danger", title: "The 811 ticket is everything", text: "If 811 was called and the utility failed to mark accurately, the utility company bears the cost \u2014 typically. If 811 was NOT called, we bear the cost. This is why the 811 column on the Project Sheet exists. No blank cells before a dig. Ever." },
        { type: "overview", variant: "takeaways", items: [
          "Permitting owns the schedule \u2014 set HO expectations accordingly at kickoff.",
          "The pipeline: Sales Ready \u2192 Permit Hold \u2192 In Permitting \u2192 Permit Applied \u2192 Permit Received \u2192 Ready to Dig.",
          "Complete packages include site plan, pool plan, PHTA/ANSI compliance, electrical, equipment cut sheets, and (often) engineer stamps.",
          "HOA approval is the #1 cause of Permit Hold delays in our market.",
          "Notes on the Project Sheet must be touched every 2 weeks minimum, dated and initialed.",
          "811 is federal law. Call 2-3 business days before dig. Hand-dig within 18\" of any marking.",
          "If a utility is hit: gas = evacuate + 911; electric = stay clear + 911; all = stop, document, call CM."
        ]}
      ]
    }
  ],
  checklist: [
    { section: "Permit Application", items: [
      "Complete permit application form for the correct municipality",
      "Site plan with setbacks, easements, pool location",
      "Pool plan (construction drawings)",
      "PHTA / ANSI compliance documentation (Energy Code & Suction Entrapment)",
      "Electrical bonding & grounding plan",
      "Equipment cut sheets and certifications",
      "Engineer-stamped drawings if walls exceed 5 ft or other engineered features",
      "HOA / ARB approval letter (if applicable)",
      "Homeowner affidavit (if required by jurisdiction)",
      "Drainage / erosion control plan (if required)",
      "Permit fee paid"
    ]},
    { section: "811 Pre-Dig", items: [
      "811 ticket placed 2-3 business days before dig",
      "All utilities marked on-site",
      "Markings photographed",
      "WHITE marking indicating proposed excavation visible",
      "Dig scheduled within marking expiration window"
    ]}
  ],
  quiz: [
    {
      id: "Q1",
      type: "single",
      prompt: "A job has been sitting in Permit Hold for 47 days with the note \u201CHO working with HOA.\u201D What\u2019s the correct response from the PM?",
      choices: [
        "Wait \u2014 it\u2019s on the homeowner",
        "Contact the homeowner, document the conversation in the notes (dated + initialed), and surface the project in Monday Meeting if there\u2019s no clear path forward",
        "Move the job out of Permit Hold to keep the list clean",
        "Escalate directly to the GM"
      ],
      correct: 1,
      explanation: "Permit Hold doesn\u2019t mean we wait passively. A stale note for 47 days requires action: reach the homeowner, document the contact, and escalate to Monday Meeting if no progress. Don\u2019t hide it by moving the job, and don\u2019t skip the CM by going straight to the GM."
    },
    {
      id: "Q2",
      type: "single",
      prompt: "On 811 markings, the standardized color for natural gas lines is:",
      choices: ["Red", "Orange", "Yellow", "Blue"],
      correct: 2,
      explanation: "YELLOW marks gas, oil, steam, petroleum, and other gaseous materials. RED is electric. ORANGE is communications/fiber. BLUE is potable water."
    },
    {
      id: "Q3",
      type: "single",
      prompt: "While excavating, the operator hits a gas line. What is the FIRST action?",
      choices: [
        "Turn off all equipment to stop the spark risk",
        "Stop work, evacuate everyone from the site (including the homeowner and neighbors), then call 911 \u2014 do not toggle any switches",
        "Call the CM",
        "Try to seal the line with dirt"
      ],
      correct: 1,
      explanation: "STOP, EVACUATE, then 911. Do not turn anything on or off \u2014 sparks ignite gas. Don\u2019t try to seal the leak yourself. Once everyone is safely back, call the gas company and your CM."
    },
    {
      id: "Q4",
      type: "multi",
      prompt: "Which of the following are commonly required as part of a Blue Haven permit package? (select all that apply)",
      choices: [
        "Pool plan and site plan",
        "PHTA/ANSI compliance documentation",
        "Equipment cut sheets",
        "Homeowner\u2019s social media accounts",
        "HOA / ARB approval letter (when applicable)",
        "Engineer-stamped drawings for walls over 5 feet"
      ],
      correctMulti: [0, 1, 2, 4, 5],
      explanation: "Social media is not part of any permit package. The other five items are standard requirements depending on jurisdiction and project specifics."
    },
    {
      id: "Q5",
      type: "single",
      prompt: "811 markings on a job were placed 35 days ago. The dig is scheduled for tomorrow. What\u2019s the correct action?",
      choices: [
        "Proceed \u2014 markings don\u2019t expire",
        "Call 811 again to refresh the markings, since they typically expire after 14-30 days",
        "Use the existing markings but dig more carefully",
        "Skip 811 \u2014 markings within 60 days are always valid"
      ],
      correct: 1,
      explanation: "811 markings typically expire after 14-30 days depending on the state. At 35 days, they\u2019re expired \u2014 call 811 again before the dig. If you proceed on expired markings and hit a utility, the legal protection from having called 811 may not apply."
    },
    {
      id: "Q6",
      type: "single",
      prompt: "True or False: Once 811 has marked utilities with paint, the digging equipment can operate confidently within a few inches of the painted lines because the marking is precise.",
      choices: ["True", "False"],
      correct: 1,
      explanation: "False. Utility marking accuracy varies. The Blue Haven / industry standard is to treat the paint as a convenient reference but to hand-dig within 18 inches either side of any marking until the line is visually confirmed."
    },
    {
      id: "Q7",
      type: "single",
      prompt: "You\u2019re assembling a permit package for a jurisdiction you\u2019ve never permitted in before. What\u2019s the right first move?",
      choices: [
        "Use the package format from the last municipality you submitted to \u2014 it should work everywhere",
        "Call the permit office directly to confirm their specific requirements and obtain any checklist they publish",
        "Submit the basic package and let them tell you what\u2019s missing",
        "Wait and ask in Monday Meeting next week"
      ],
      correct: 1,
      explanation: "Requirements vary across our SC, NC, and GA service areas. A 5-minute call to the permit office to confirm exact requirements saves a 2-3 week rejection cycle. Build up a running file of what each jurisdiction requires so the team builds shared knowledge over time."
    },
    {
      id: "Q8",
      type: "single",
      prompt: "A homeowner asks you when their pool will be done. The project just entered Permit Hold yesterday and requires HOA approval before permitting can begin. What\u2019s the appropriate response?",
      choices: [
        "\u201CWe\u2019ll start digging in two weeks.\u201D",
        "\u201CIt depends on the HOA timeline \u2014 we\u2019re ready to apply once they approve, then the city permit typically takes a few weeks but varies. I\u2019ll keep you updated as each step progresses.\u201D",
        "\u201CI have no idea.\u201D",
        "\u201CYou should ask the GM.\u201D"
      ],
      correct: 1,
      explanation: "Set realistic expectations honestly. Explain the sequence (HOA \u2192 city permit), acknowledge the unknowns, and commit to communication. Vague promises and deflection both damage trust; the honest answer that includes a commitment to stay in touch is what Blue Haven customers should hear."
    }
  ]
};

// Module: Excavation
const MODULE_EXCAVATION = {
  id: "excavation",
  title: "Excavation",
  description: "The first physical phase of every project. Bad excavation costs everyone \u2014 extra shotcrete, extra forming, an angry homeowner, a delayed schedule. This module covers Blue Haven excavation standards, what to do before the dig, and how to verify the dirtwork is right before forms go up.",
  estimatedMinutes: 60,
  lessons: [
    {
      id: "L1",
      title: "Why Excavation Matters",
      duration: 8,
      content: [
        { type: "p", text: "Excavation looks simple from the outside \u2014 dig a hole the shape of the pool. The reality is that everything downstream of excavation depends on getting it right, and there is no easy way to fix excavation mistakes after the fact." },
        { type: "callout", variant: "warn", title: "What bad excavation actually costs us", text: "An excessively large hole means the form crew spends extra time and lumber, the shotcreter sprays extra material to get back to the design shape, and the engineer\u2019s steel design is no longer accurate for the wall thickness that ends up in place. A messy site means an angry homeowner. None of these are recoverable \u2014 they are real costs to every project that gets dug wrong." },
        { type: "p", text: "Your job as PM is to make sure the dig matches the plan, the Blue Haven standards, and the site conditions. Your CM will audit you against this. The excavation checklist is your line of defense." },
        { type: "overview", variant: "intro", items: [
          "What to verify before any digging happens \u2014 geotech, 811, drainage",
          "Blue Haven dig standards: dimensions, depths, slopes, shape, forms",
          "Site discipline: silt fence, grass, downspouts, street cleanliness",
          "How to inspect the dig before forms go up",
          "Safety standards \u2014 the 45-degree rule, shoring, edge discipline"
        ]}
      ]
    },
    {
      id: "L2",
      title: "Before the Dig \u2014 Pre-Excavation Checks",
      duration: 12,
      content: [
        { type: "p", text: "More projects get into trouble during the first two days of excavation than any other phase \u2014 because the team didn\u2019t do enough work before the excavator showed up. These are the items that have to be locked down first." },
        { type: "h", text: "811 \u2014 Call Before You Dig" },
        { type: "p", text: "Federal law and common sense. 811 (or your local Call-Before-You-Dig service) marks underground utilities at the site so you don\u2019t hit gas, electric, water, sewer, communications, or irrigation. The Project Sheet has an 811 column for a reason \u2014 if it\u2019s blank, the dig doesn\u2019t happen." },
        { type: "callout", variant: "danger", title: "If you hit a utility", text: "It\u2019s a major incident. Stop work immediately, secure the area, and call your CM and the utility company. If a gas line is hit, evacuate the site and call 911. \u201CWe didn\u2019t know\u201D is not a defense if 811 was never called." },
        { type: "h", text: "Read the Geotech Report \u2014 Words to Watch" },
        { type: "p", text: "Before the dig, read the soils report. Certain words should change how you approach the excavation:" },
        { type: "iconlist", tone: "warn", items: [
          { icon: AlertTriangle, title: "Loose fill", text: "Soil has been previously moved, may not bear well \u2014 often must be removed and replaced." },
          { icon: AlertTriangle, title: "Organic", text: "Roots, peat, decomposing material. Will compress under the pool \u2014 must be removed." },
          { icon: AlertTriangle, title: "Rock", text: "May require special equipment or blasting. Slows the dig and may add cost." },
          { icon: AlertTriangle, title: "Water table", text: "You may hit groundwater. Sumps and dewatering must be planned in advance." },
          { icon: AlertTriangle, title: "Sand or gravel", text: "Less stable walls, may need shoring during the dig." },
          { icon: ShieldAlert, title: "Seismic, fault, or sliding", text: "Escalate to your CM and engineer immediately \u2014 do not proceed without direction." }
        ]},
        { type: "callout", variant: "info", title: "When the geotech says one thing and the dirt says another", text: "If the actual soil at depth doesn\u2019t look like the geotech report described, stop and call. The pool should never be founded on two clearly different soils \u2014 that\u2019s an over-excavation conversation with the engineer, not a field judgment call." },
        { type: "h", text: "Drainage Diversion" },
        { type: "p", text: "Before any digging: divert all surface drainage AROUND the proposed hole. Excavation creates a low spot that will collect every drop of rain on the site if you don\u2019t plan for it. Look for downspouts that need to be redirected, swales that funnel water toward the pool, and adjacent slopes that drain toward the dig." },
        { type: "h", text: "Septic, Wells, and Other Buried Surprises" },
        { type: "p", text: "Look for the septic tank. Look for old wells. Look for buried debris (trash, old foundations, abandoned utilities). These are not always on the survey. The pre-excavation walk is your last chance to catch them before the excavator finds them the hard way." }
      ]
    },
    {
      id: "L3",
      title: "Blue Haven Excavation Standards \u2014 The Dig Itself",
      duration: 18,
      content: [
        { type: "p", text: "These are the Blue Haven standards your CM will audit you against. Memorize them. The numbers are not negotiable \u2014 they exist because they make every downstream phase work correctly." },
        { type: "h", text: "Size \u2014 Formed 12\" Back" },
        { type: "p", text: "The hole is excavated 12 inches larger than the finished pool dimensions on every side. This 12-inch gap is the working space for the form crew \u2014 they need room to set forms plumb, attach kickers, and access the back of the form. Less than 12\" and the form crew suffers. More than 12\" and the shotcreter has to fill the extra void." },
        { type: "h", text: "Depth \u2014 11\" More than Finish Depth" },
        { type: "p", text: "Excavate 11 inches deeper than the finished water depth at every point. This accounts for the shotcrete floor thickness plus the plaster/pebble finish thickness. If the plan shows 5\u2019 0\" at the deep end finish water depth, you\u2019re digging 5\u2019 11\"." },
        { type: "callout", variant: "warn", title: "Don\u2019t over-dig", text: "Going deeper than 11\" doesn\u2019t \u201Cgive flexibility\u201D \u2014 it adds shotcrete cost and changes the structural design. Match the standard. Over-excavation is as bad as under-excavation." },
        { type: "h", text: "Slopes \u2014 Split in 1/3" },
        { type: "p", text: "Pool slopes (the transitions from shallow to deep) are split in thirds along the slope length \u2014 unless the plan specifies otherwise, or unless the deep end is over 8 feet (where engineering may dictate a different slope). The 1/3 split prevents over-steep transitions that are dangerous and difficult to plaster." },
        { type: "h", text: "Shape \u2014 Correct Contours, Squared at the House Point" },
        { type: "p", text: "The shape of the dig must match the plan contours. For freeform pools, the dig follows the curves of the design. For geometric pools (rectangles, L-shapes), the dig must be squared off at the correct house reference point \u2014 this is the point used to align the pool to the structure." },
        { type: "h", text: "Forms \u2014 Plumb, Level, with Kickers, RBB Formed" },
        { type: "p", text: "Forms must be set plumb (vertical, not leaning) and level (horizontal at the correct elevation). Kickers (diagonal supports) hold the forms in place against the pressure of shotcrete spray. RBB \u2014 the Raised Bond Beam \u2014 is formed where the design calls for it (raised walls, spas, infinity-edge details). \u201CGood enough\u201D forms produce a crooked pool. Plumb means plumb." },
        { type: "h", text: "Skimmers \u2014 18 \u00D7 18 \u00D7 30, with Support Board" },
        { type: "p", text: "Skimmer cuts are 18 inches wide, 18 inches tall, 30 inches deep. A board is placed for skimmer support. The skimmer must be level with the form and set back at the correct depth so the skimmer lid stays out of the coping." },
        { type: "h", text: "Forms Touch Ground \u2014 Including Skimmer Box" },
        { type: "p", text: "All forms (including skimmer boxes) must be completed all the way down to ground contact. Gaps under forms allow shotcrete to escape and produce voids in the wall." }
      ]
    },
    {
      id: "L4",
      title: "Site Discipline \u2014 What Surrounds the Hole",
      duration: 12,
      content: [
        { type: "p", text: "Every PM gets the dig itself \u2014 the standards above. The differentiator between good PMs and great ones is what the site looks like at the end of excavation day." },
        { type: "h", text: "Pre-Grading and Drainage" },
        { type: "p", text: "Before walking off the site, the area around the pool should be pre-graded with drainage running AWAY from the pool. The site should not have low spots that collect water near the dig. This is your last chance before forming, steel, and shotcrete crews are on site." },
        { type: "h", text: "Silt Fence" },
        { type: "p", text: "If required by the site (most are, especially with grading), silt fence goes up. This is environmental compliance \u2014 sediment runoff into storm drains is a violation that can trigger fines. If there\u2019s any question whether silt fence is needed, install it." },
        { type: "h", text: "Street, Sidewalk, Driveway Cleaned" },
        { type: "p", text: "Tracked dirt on the street, sidewalk, or driveway is the #1 thing that makes neighbors complain and homeowners angry. End of every excavation day: clean the public surfaces. This is a Blue Haven brand standard \u2014 we don\u2019t leave a mess where the public can see it." },
        { type: "h", text: "Grass Under Forms and at Graded Areas" },
        { type: "p", text: "Grass is removed under all forms and where dirt has been graded out. Grass under a form prevents the form from sitting flush; grass under graded soil decomposes and creates voids." },
        { type: "h", text: "Downspouts Redirected" },
        { type: "p", text: "Any downspouts that drain toward the pool location are redirected away. Otherwise the next rain dumps roof water into your hole." },
        { type: "h", text: "No Dirt or Debris on Landscaping or Fencing" },
        { type: "p", text: "Dirt piles are placed on tarps, not on the homeowner\u2019s lawn or against their fence. No debris on landscaping. The homeowner is watching, and the homeowner remembers." },
        { type: "callout", variant: "info", title: "The CM site visit standard", text: "When your CM shows up to inspect, they are looking for two things: (1) does the dig meet Blue Haven standards, and (2) does the site look like a Blue Haven job site \u2014 organized, clean, professional. If the second answer is no, the conversation gets long no matter how good the dig is." }
      ]
    },
    {
      id: "L5",
      title: "Safety \u2014 The 45-Degree Rule and Edge Discipline",
      duration: 10,
      content: [
        { type: "p", text: "Excavation is the most dangerous physical phase of pool construction. People die in excavations every year in this industry. The standards below are non-negotiable." },
        { type: "h", text: "The 45-Degree Rule" },
        { type: "p", text: "If the excavated hole is 5 feet deep, the horizontal distance from the edge of the hole to any structure (building foundation, retaining wall, fence, equipment, vehicle, person) should be at least 5 feet \u2014 a 45-degree angle from the bottom of the dig to the structure. Only engineered foundations may be closer." },
        { type: "callout", variant: "warn", title: "Why this rule exists", text: "The soil between the bottom of the hole and an adjacent foundation is what supports that foundation. Cut into that triangle and you can undermine the structure. \u201CWe didn\u2019t hit it\u201D doesn\u2019t mean we didn\u2019t damage it." },
        { type: "h", text: "Shoring \u2014 When It\u2019s Required" },
        { type: "p", text: "Shoring is required in: unstable soils, trenches deeper than 5 feet, excavations against retaining walls or foundations endangered by the dig. If you\u2019re unsure whether shoring is required, the answer is to ask your CM, not to skip it." },
        { type: "h", text: "Edge Discipline" },
        { type: "iconlist", tone: "danger", items: [
          { icon: HardHat, title: "Heavy equipment clearance", text: "Heavy equipment never gets within the 45-degree rule distance of the edge." },
          { icon: AlertTriangle, title: "Stay off the edge", text: "Don\u2019t stand or sit on the edge of an excavation." },
          { icon: ShieldAlert, title: "High cuts", text: "Don\u2019t stand longer than necessary against high cuts (over 5 ft) \u2014 and never when equipment is above you." },
          { icon: Eye, title: "Watch for surface cracking", text: "Surface cracking in soil above an excavation is an early warning of cave-in \u2014 evacuate and assess immediately." },
          { icon: Hammer, title: "Stabilize unstable cuts", text: "In unstable cuts, immediate back-forming or a flash coat of shotcrete stabilizes the wall." }
        ]},
        { type: "h", text: "Don\u2019t Let the Hole Sit" },
        { type: "p", text: "An open excavation is a liability and a deteriorating asset. The longer it sits, the more rainwater collects, the more walls slough, the more roots and animals find their way in. Process plumbing and steel work immediately after excavation, get the pool shot. Do not let excavations sit for weeks or months." },
        { type: "h", text: "Talk to the Homeowner About the Hole" },
        { type: "p", text: "An open excavation in their backyard is dangerous to the homeowner, their kids, their dog, and any visitors. Make sure the homeowner understands they need to keep people away from the edge until forming and shotcrete are done." },
        { type: "overview", variant: "takeaways", items: [
          "Call 811 before any dig. Read the geotech report; flag loose fill, organic, rock, water, sand, seismic.",
          "Standards are non-negotiable: 12\" formed back, 11\" deeper than finish, slopes split 1/3.",
          "Forms plumb, level, with kickers; RBB formed where designed; skimmers 18\u00D718\u00D730 with support board.",
          "Site discipline is part of the dig: silt fence, clean street, no debris on landscaping.",
          "45-degree rule: depth = minimum horizontal distance to structures.",
          "Don\u2019t let excavations sit \u2014 process plumbing and steel immediately, get the pool shot."
        ]}
      ]
    }
  ],
  checklist: [
    { section: "Pre-Excavation", items: [
      "811 called and utilities marked on-site",
      "Geotech report read; soil flags noted (loose fill, organic, rock, water, etc.)",
      "Surface drainage diverted around proposed hole",
      "Septic, wells, or other buried items located"
    ]},
    { section: "The Dig", items: [
      "Size \u2014 formed 12\" back from finish dimensions",
      "Depths \u2014 11\" deeper than finish water depth",
      "Slopes \u2014 split in 1/3 (unless plan specifies, or over 8 ft)",
      "Shape \u2014 correct contours and/or squared at house point",
      "Squared off correct house point",
      "Forms \u2014 plumb, level, with kickers, RBB formed",
      "Skimmers cut in \u2014 18\u00D718\u00D730, board for skimmer support",
      "All forms completed to touch ground including skimmer box"
    ]},
    { section: "Site Discipline", items: [
      "Pre-graded with drainage away from pool",
      "Silt fence installed (if needed)",
      "Street, sidewalk, driveway cleaned",
      "Grass removed under forms and where dirt is graded out",
      "Downspouts redirected",
      "No dirt or debris against fence or on landscaping"
    ]}
  ],
  quiz: [
    {
      id: "Q1",
      type: "single",
      prompt: "The plan shows a finish water depth of 6\u2019 0\" at the deep end. Per Blue Haven standards, how deep should the excavation be at that point?",
      choices: ["5\u2019 1\"", "6\u2019 0\"", "6\u2019 11\"", "7\u2019 0\""],
      correct: 2,
      explanation: "Excavate 11 inches deeper than finish water depth to account for shotcrete floor thickness and plaster/pebble finish. 6\u2019 0\" + 11\" = 6\u2019 11\"."
    },
    {
      id: "Q2",
      type: "single",
      prompt: "How far back from the finished pool dimensions should the hole be excavated, per Blue Haven standards?",
      choices: ["6 inches", "12 inches", "18 inches", "24 inches"],
      correct: 1,
      explanation: "The hole is formed 12\" back from finished dimensions. This gives the form crew working space without creating excess void for the shotcreter to fill."
    },
    {
      id: "Q3",
      type: "single",
      prompt: "An excavation is 6 feet deep. Per the 45-degree rule, the minimum horizontal distance from the edge of the hole to any nearby structure should be:",
      choices: ["3 feet", "5 feet", "6 feet", "10 feet"],
      correct: 2,
      explanation: "The 45-degree rule states horizontal distance to any structure should be at least equal to the depth. A 6 ft deep hole requires 6 ft of horizontal clearance to structures, unless the structure has an engineered foundation."
    },
    {
      id: "Q4",
      type: "multi",
      prompt: "Which of the following must be done BEFORE the excavator starts digging? (select all that apply)",
      choices: [
        "811 / Call Before You Dig completed and utilities marked",
        "Geotech report reviewed for soil flags",
        "Surface drainage diverted around proposed hole",
        "Plumbing crew on-site",
        "Septic tank, wells, and buried items located"
      ],
      correctMulti: [0, 1, 2, 4],
      explanation: "The plumbing crew comes after excavation, not before. The other four items are all critical pre-excavation gates."
    },
    {
      id: "Q5",
      type: "single",
      prompt: "While excavating, the soil at the deep end is clearly different from the soil at the shallow end \u2014 the geotech report didn\u2019t mention this. What\u2019s the right action?",
      choices: [
        "Continue digging \u2014 the engineer can sort it out later",
        "Stop and call the CM and the geotechnical engineer; the pool should not be founded on two different soils without engineering review",
        "Pack down the soft soil with the excavator bucket",
        "Switch to a different excavator operator"
      ],
      correct: 1,
      explanation: "A pool founded on two clearly different soils is at risk of differential settlement. Stop, escalate to engineering, and resolve before continuing. Over-excavation and replacement may be required."
    },
    {
      id: "Q6",
      type: "single",
      prompt: "True or False: Pool slopes (transitions from shallow to deep) at Blue Haven are split in halves \u2014 50% of the slope distance at the shallow taper, 50% at the deep taper.",
      choices: ["True", "False"],
      correct: 1,
      explanation: "False. Blue Haven standard is to split slopes in THIRDS, not halves \u2014 unless the plan specifies otherwise or the deep end exceeds 8 ft (where engineering may dictate differently)."
    },
    {
      id: "Q7",
      type: "single",
      prompt: "The CM arrives for a site visit at end of dig day. The hole looks great. There\u2019s a 30-foot dirt smear down the driveway, the homeowner\u2019s rose bed has dirt on it, and grass is still under several form locations. What\u2019s the CM\u2019s response?",
      choices: [
        "Sign off the dig \u2014 the dirt issues are minor",
        "Address all three issues with the PM on the spot, document them, and verify correction; the dig is incomplete until site discipline is met",
        "Sign off the dig but mention it next Monday",
        "Ignore it \u2014 the form crew can clean up later"
      ],
      correct: 1,
      explanation: "Site discipline is part of the excavation standard, not a nicety. A clean dig is incomplete if the surrounding site is a mess. The CM\u2019s job is to enforce both, on the spot."
    },
    {
      id: "Q8",
      type: "single",
      prompt: "True or False: Once excavated, a hole can sit open for several weeks while waiting on plumbing and steel scheduling, with no significant downside.",
      choices: ["True", "False"],
      correct: 1,
      explanation: "False. Open excavations collect water, walls slough, organic material accumulates, and the dig deteriorates. Process plumbing and steel work immediately and get the pool shot. Don\u2019t let excavations sit."
    }
  ]
};

// ============ HELPER COMPONENTS ============

const Logo = ({ size = 40, light = false, variant = "stacked" }) => {
  // Stacked: ~2.67:1 aspect; Icon: 1:1 (square)
  const isIcon = variant === "icon";
  const height = size;
  const width = isIcon ? height : height * 2.67;
  const src = isIcon ? BH_LOGO_ICON : BH_LOGO_STACKED;
  const alt = "Blue Haven Pools & Spas";

  if (light) {
    // On dark/colored backgrounds, sit the logo on a white rounded surface so the brand-blue artwork stays legible.
    return (
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: isIcon ? "50%" : 12,
          padding: isIcon ? `${height * 0.08}px` : `${height * 0.18}px ${height * 0.32}px`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{ height, width: "auto", display: "block" }}
        />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      style={{ height, width: "auto", display: "block" }}
    />
  );
};

const Pill = ({ children, color, bg }) => (
  <span
    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
    style={{ color, backgroundColor: bg }}
  >
    {children}
  </span>
);

const ProgressBar = ({ value, height = 6 }) => (
  <div
    className="w-full rounded-full overflow-hidden"
    style={{ height, backgroundColor: BRAND.lightBlue }}
  >
    <div
      className="h-full rounded-full transition-all duration-500"
      style={{
        width: `${Math.min(100, Math.max(0, value))}%`,
        backgroundColor: BRAND.blue
      }}
    />
  </div>
);

const Button = ({ children, onClick, variant = "primary", icon: Icon, size = "md", disabled, full }) => {
  const sizes = {
    sm: { px: "0.75rem", py: "0.45rem", fontSize: "0.8125rem", iconSize: 14 },
    md: { px: "1.25rem", py: "0.65rem", fontSize: "0.9375rem", iconSize: 16 },
    lg: { px: "1.75rem", py: "0.85rem", fontSize: "1rem", iconSize: 18 }
  };
  const s = sizes[size];
  const variants = {
    primary: { bg: BRAND.navy, color: "#fff", border: BRAND.navy, hoverBg: BRAND.blue },
    secondary: { bg: "#fff", color: BRAND.navy, border: BRAND.border, hoverBg: BRAND.lightBlue },
    ghost: { bg: "transparent", color: BRAND.navy, border: "transparent", hoverBg: BRAND.lightBlue },
    danger: { bg: "#fff", color: BRAND.danger, border: BRAND.border, hoverBg: "#FEF2F2" }
  };
  const v = variants[variant];
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-150"
      style={{
        padding: `${s.py} ${s.px}`,
        fontSize: s.fontSize,
        backgroundColor: hover && !disabled ? v.hoverBg : v.bg,
        color: v.color,
        border: `1px solid ${v.border}`,
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        width: full ? "100%" : "auto"
      }}
    >
      {Icon && <Icon size={s.iconSize} strokeWidth={2.4} />}
      {children}
    </button>
  );
};

const Card = ({ children, padding = "1.5rem", style }) => (
  <div
    style={{
      backgroundColor: BRAND.surface,
      border: `1px solid ${BRAND.border}`,
      borderRadius: 14,
      padding,
      ...style
    }}
  >
    {children}
  </div>
);

const Callout = ({ variant = "info", title, children }) => {
  const variants = {
    info: { bg: BRAND.lightBlue, border: BRAND.blue, color: BRAND.navy },
    warn: { bg: "#FEF3E0", border: "#D97706", color: "#7C2D12" },
    danger: { bg: "#FEF2F2", border: BRAND.danger, color: "#7F1D1D" },
    success: { bg: "#ECFDF5", border: BRAND.success, color: "#065F46" }
  };
  const v = variants[variant];
  return (
    <div
      className="my-4 px-5 py-4 rounded-lg"
      style={{
        backgroundColor: v.bg,
        borderLeft: `4px solid ${v.border}`
      }}
    >
      {title && (
        <div className="font-bold mb-1.5" style={{ color: v.color, fontSize: "0.9375rem" }}>
          {title}
        </div>
      )}
      <div style={{ color: v.color, fontSize: "0.9375rem", lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  );
};

// ============ LOGIN PAGE ============
const LoginPage = ({ onLogin }) => {
  const [hover, setHover] = useState(false);
  const [hover2, setHover2] = useState(false);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: `linear-gradient(135deg, ${BRAND.navy} 0%, ${BRAND.blue} 60%, ${BRAND.accent} 100%)`
      }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-block mb-6">
            <Logo size={56} light />
          </div>
          <h1
            className="text-white font-black tracking-tight"
            style={{ fontSize: "2rem", lineHeight: 1.1, marginBottom: 8 }}
          >Welcome back</h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem" }}>
            Sign in to access your training program
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 18,
            padding: "2.5rem 2rem",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)"
          }}
        >
          <button
            onClick={() => onLogin(MOCK_USERS[0])}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-lg font-semibold transition-all"
            style={{
              border: `1.5px solid ${hover ? BRAND.navy : BRAND.border}`,
              backgroundColor: hover ? BRAND.lightBlue : "#fff",
              color: BRAND.text,
              fontSize: "0.9375rem"
            }}
          >
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4 5.6l6.2 5.2C41.4 35.1 44 30 44 24c0-1.3-.1-2.6-.4-3.9z"/>
            </svg>
            Continue with Google
          </button>

          <button
            onClick={() => onLogin(MOCK_USERS[0])}
            onMouseEnter={() => setHover2(true)}
            onMouseLeave={() => setHover2(false)}
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-lg font-semibold transition-all mt-3"
            style={{
              border: `1.5px solid ${hover2 ? BRAND.navy : BRAND.border}`,
              backgroundColor: hover2 ? BRAND.lightBlue : "#fff",
              color: BRAND.text,
              fontSize: "0.9375rem"
            }}
          >
            <svg width="18" height="18" viewBox="0 0 23 23">
              <path fill="#f25022" d="M1 1h10v10H1z"/>
              <path fill="#00a4ef" d="M1 12h10v10H1z"/>
              <path fill="#7fba00" d="M12 1h10v10H12z"/>
              <path fill="#ffb900" d="M12 12h10v10H12z"/>
            </svg>
            Continue with Microsoft
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: BRAND.border }}></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span style={{ backgroundColor: "#fff", padding: "0 0.75rem", color: BRAND.muted, fontSize: "0.8125rem" }}>
                Demo: jump in as
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {MOCK_USERS.slice(0, 3).map((u, i) => {
              const role = MOCK_USERS.find(x => x.email === u.email).role;
              const labels = ["PM", "CM", "GM"];
              const target = MOCK_USERS.find(x => x.role === labels[i]);
              return (
                <button
                  key={i}
                  onClick={() => onLogin(target)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    border: `1px solid ${BRAND.border}`,
                    backgroundColor: "#fff",
                    color: BRAND.navy
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BRAND.lightBlue}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#fff"}
                >
                  {labels[i]}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-center mt-6" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8125rem" }}>
          Blue Haven Training Academy &middot; Internal use only
        </p>
      </div>
    </div>
  );
};

// ============ TOP NAV ============
const TopNav = ({ user, view, onView, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = user.role === "GM" || user.role === "CM";

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "training", label: "My Training", icon: BookOpen },
    { id: "library", label: "Reference Library", icon: FileText },
    ...(isAdmin ? [{ id: "admin", label: "Admin", icon: Settings }] : [])
  ];

  return (
    <nav
      className="sticky top-0 z-40"
      style={{
        backgroundColor: "#fff",
        borderBottom: `1px solid ${BRAND.border}`
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <Logo size={32} />
            <div
              className="hidden sm:block pl-3"
              style={{ borderLeft: `1px solid ${BRAND.border}` }}
            >
              <div
                className="uppercase tracking-widest font-bold"
                style={{ color: BRAND.muted, fontSize: "0.6875rem", letterSpacing: "0.14em" }}
              >
                Training Academy
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const active = view === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onView(item.id)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    color: active ? BRAND.navy : BRAND.muted,
                    backgroundColor: active ? BRAND.lightBlue : "transparent"
                  }}
                  onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = BRAND.navy; }}
                  onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = BRAND.muted; }}
                >
                  <Icon size={16} strokeWidth={2.4} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-3 px-3 py-1.5 rounded-lg transition-all"
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BRAND.lightBlue}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
          >
            <div
              className="rounded-full flex items-center justify-center font-bold text-white"
              style={{ width: 36, height: 36, backgroundColor: BRAND.blue, fontSize: "0.8125rem" }}
            >
              {user.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-sm font-semibold" style={{ color: BRAND.text }}>{user.name}</div>
              <div className="text-xs" style={{ color: BRAND.muted }}>{user.role}</div>
            </div>
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 mt-2 w-48 rounded-lg overflow-hidden"
              style={{
                backgroundColor: "#fff",
                border: `1px solid ${BRAND.border}`,
                boxShadow: "0 10px 30px rgba(0,0,0,0.12)"
              }}
            >
              <button
                onClick={() => { setMenuOpen(false); onLogout(); }}
                className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-medium text-left transition-all"
                style={{ color: BRAND.text }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BRAND.lightBlue}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#fff"}
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

// ============ DASHBOARD ============
const Dashboard = ({ user, onOpenModule, onView }) => {
  const completed = PHASES.filter(p => p.status === "completed").length;
  const inProgress = PHASES.filter(p => p.status === "in_progress").length;
  const totalProgress = Math.round(PHASES.reduce((s, p) => s + p.progress, 0) / PHASES.length);

  const nextModule = PHASES.find(p => p.status === "in_progress") || PHASES.find(p => p.status === "not_started");

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Hero / welcome */}
      <div
        className="rounded-2xl p-8 mb-8 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${BRAND.navy} 0%, ${BRAND.blue} 100%)`
        }}
      >
        <div
          className="absolute -right-8 -top-8"
          style={{ opacity: 0.12, pointerEvents: "none" }}
        >
          <img
            src={BH_LOGO_ICON}
            alt=""
            style={{
              height: 240,
              width: "auto",
              display: "block",
              filter: "brightness(0) invert(1)"
            }}
          />
        </div>
        <div className="relative">
          <Pill color="#fff" bg="rgba(255,255,255,0.2)">
            {user.role} TRACK
          </Pill>
          <h1 className="text-white font-black mt-4" style={{ fontSize: "2.25rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            Welcome back, {user.name.split(" ")[0]}.
          </h1>
          <p className="text-white/85 mt-2 max-w-xl" style={{ fontSize: "1.0625rem" }}>
            Continue your phase-based training. Each module mirrors a real Blue Haven project phase \u2014 from plan review through final inspection.
          </p>
          {nextModule && (
            <div className="mt-6 flex items-center gap-3">
              <Button
                size="lg"
                icon={PlayCircle}
                onClick={() => onOpenModule(nextModule.id)}
                variant="secondary"
              >
                Continue: {nextModule.title}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Overall progress", value: `${totalProgress}%`, icon: TrendingUp, color: BRAND.blue },
          { label: "Completed phases", value: completed, icon: CheckCircle2, color: BRAND.success },
          { label: "In progress", value: inProgress, icon: Clock, color: BRAND.warning },
          { label: "Remaining", value: PHASES.length - completed - inProgress, icon: Circle, color: BRAND.muted }
        ].map((stat, i) => (
          <Card key={i}>
            <div className="flex items-center justify-between mb-3">
              <span style={{ color: BRAND.muted, fontSize: "0.8125rem", fontWeight: 600 }}>
                {stat.label.toUpperCase()}
              </span>
              <stat.icon size={18} color={stat.color} strokeWidth={2.5} />
            </div>
            <div className="font-black" style={{ fontSize: "1.875rem", color: BRAND.ink, letterSpacing: "-0.02em" }}>
              {stat.value}
            </div>
          </Card>
        ))}
      </div>

      {/* Phase grid header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-black" style={{ fontSize: "1.5rem", color: BRAND.ink, letterSpacing: "-0.01em" }}>
            Foundation curriculum
          </h2>
          <p style={{ color: BRAND.muted, fontSize: "0.9375rem", marginTop: 4 }}>
            Built on the Blue Haven project sheet \u2014 every phase, every standard, in operational order.
          </p>
        </div>
        <Button variant="secondary" icon={Filter} size="sm">All phases</Button>
      </div>

      {/* Phase cards grouped by stage */}
      {["Pre-Construction", "Construction", "Closeout"].map(group => {
        const phasesInGroup = PHASES.filter(p => p.group === group);
        const groupCfg = {
          "Pre-Construction": { color: BRAND.blue, label: "PRE-CONSTRUCTION" },
          "Construction": { color: BRAND.navy, label: "CONSTRUCTION" },
          "Closeout": { color: BRAND.success, label: "CLOSEOUT" }
        }[group];
        return (
          <div key={group} className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="font-black uppercase"
                style={{ color: groupCfg.color, fontSize: "0.75rem", letterSpacing: "0.1em" }}
              >
                {groupCfg.label}
              </div>
              <div style={{ flex: 1, height: 1, backgroundColor: BRAND.border }} />
              <span className="text-xs font-semibold" style={{ color: BRAND.muted }}>
                {phasesInGroup.length} {phasesInGroup.length === 1 ? "phase" : "phases"}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {phasesInGroup.map((phase, i) => {
                const globalIdx = PHASES.findIndex(p => p.id === phase.id);
                return (
                  <PhaseCard
                    key={phase.id}
                    phase={phase}
                    index={globalIdx}
                    onClick={() => onOpenModule(phase.id)}
                  />
                );
              })}
            </div>
          </div>
        );
      })}

      {/* GM Advanced Track \u2014 visible only to GMs */}
      {user.role === "GM" && (
        <div className="mt-12">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Pill color={BRAND.navy} bg={BRAND.lightBlue}>GM ADVANCED</Pill>
              </div>
              <h2 className="font-black" style={{ fontSize: "1.5rem", color: BRAND.ink, letterSpacing: "-0.01em" }}>
                General Manager track
              </h2>
              <p style={{ color: BRAND.muted, fontSize: "0.9375rem", marginTop: 4 }}>
                Strategy, operations, finance, sales, and people \u2014 everything a Blue Haven GM owns.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {GM_TRACK.map((section, i) => (
              <GMSectionCard
                key={section.id}
                section={section}
                index={i}
                onOpenTopic={(topicId) => onOpenModule(topicId)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const PhaseCard = ({ phase, index, onClick }) => {
  const [hover, setHover] = useState(false);
  const Icon = phase.icon;
  const isLocked = phase.status === "not_started" && index > 1;
  const statusConfig = {
    completed: { label: "Completed", color: BRAND.success, bg: "#ECFDF5" },
    in_progress: { label: "In progress", color: BRAND.warning, bg: "#FEF3C7" },
    not_started: { label: isLocked ? "Locked" : "Available", color: BRAND.muted, bg: "#F3F4F6" }
  };
  const cfg = statusConfig[phase.status];

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="cursor-pointer transition-all"
      style={{
        backgroundColor: BRAND.surface,
        border: `1px solid ${hover ? BRAND.blue : BRAND.border}`,
        borderRadius: 14,
        padding: "1.25rem 1.25rem 1rem",
        transform: hover ? "translateY(-2px)" : "none",
        boxShadow: hover ? "0 12px 30px rgba(14,61,124,0.12)" : "none"
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="rounded-xl flex items-center justify-center"
          style={{
            width: 44, height: 44,
            backgroundColor: phase.status === "in_progress" ? BRAND.lightBlue : "#F3F4F6",
            color: phase.status === "in_progress" ? BRAND.navy : BRAND.muted
          }}
        >
          <Icon size={22} strokeWidth={2.2} />
        </div>
        <Pill color={cfg.color} bg={cfg.bg}>
          {isLocked && <Lock size={11} />}
          {cfg.label}
        </Pill>
      </div>

      <div className="text-xs font-bold mb-1" style={{ color: BRAND.muted, letterSpacing: "0.08em" }}>
        PHASE {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="font-bold mb-3" style={{ fontSize: "1.0625rem", color: BRAND.ink, lineHeight: 1.3 }}>
        {phase.title}
      </h3>

      <div className="flex items-center gap-3 mb-3" style={{ fontSize: "0.8125rem", color: BRAND.muted }}>
        <span className="flex items-center gap-1">
          <Clock size={13} /> {phase.est} min
        </span>
        <span>&middot;</span>
        <span>{phase.lessons} lessons</span>
        {phase.items > 0 && (
          <>
            <span>&middot;</span>
            <span>{phase.items} checklist items</span>
          </>
        )}
      </div>

      {phase.status !== "not_started" && (
        <>
          <ProgressBar value={phase.progress} />
          <div className="text-xs font-semibold mt-2" style={{ color: BRAND.muted }}>
            {phase.progress}% complete
          </div>
        </>
      )}
    </div>
  );
};

// ============ GM SECTION CARD ============
const GMSectionCard = ({ section, index, onOpenTopic }) => {
  const [expanded, setExpanded] = useState(index === 0); // first section open by default
  const Icon = section.icon;
  const sectionNum = String(index + 1).padStart(2, "0");

  return (
    <div
      style={{
        backgroundColor: BRAND.surface,
        border: `1px solid ${BRAND.border}`,
        borderRadius: 14,
        overflow: "hidden"
      }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 p-5 transition-all text-left"
        style={{ backgroundColor: expanded ? BRAND.lightBlue + "60" : "transparent" }}
        onMouseEnter={(e) => { if (!expanded) e.currentTarget.style.backgroundColor = "#F8FAFC"; }}
        onMouseLeave={(e) => { if (!expanded) e.currentTarget.style.backgroundColor = "transparent"; }}
      >
        <div
          className="rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ width: 48, height: 48, backgroundColor: BRAND.navy, color: "#fff" }}
        >
          <Icon size={22} strokeWidth={2.2} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs font-bold" style={{ color: BRAND.muted, letterSpacing: "0.08em" }}>
              SECTION {sectionNum}
            </span>
            <span style={{ color: BRAND.border }}>&middot;</span>
            <span className="text-xs font-bold" style={{ color: BRAND.muted }}>
              {section.topics.length} topics
            </span>
          </div>
          <h3 className="font-black" style={{ fontSize: "1.0625rem", color: BRAND.ink, lineHeight: 1.3 }}>
            {section.title}
          </h3>
          <p style={{ color: BRAND.muted, fontSize: "0.875rem", marginTop: 2 }}>
            {section.description}
          </p>
        </div>
        <ChevronRight
          size={20}
          color={BRAND.muted}
          style={{
            transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 200ms"
          }}
        />
      </button>

      {expanded && (
        <div style={{ borderTop: `1px solid ${BRAND.border}`, backgroundColor: "#FBFCFE" }}>
          {section.topics.map((topic, i) => (
            <button
              key={topic.id}
              onClick={() => onOpenTopic(topic.id)}
              className="w-full flex items-center gap-3 px-5 py-3.5 text-left transition-all"
              style={{ borderBottom: i < section.topics.length - 1 ? `1px solid ${BRAND.border}` : "none" }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BRAND.lightBlue + "60"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
            >
              <div
                className="rounded-md flex items-center justify-center flex-shrink-0"
                style={{ width: 28, height: 28, backgroundColor: "#fff", border: `1px solid ${BRAND.border}` }}
              >
                <Circle size={10} color={BRAND.muted} />
              </div>
              <div className="flex-1">
                <div style={{ fontSize: "0.875rem", color: BRAND.text, fontWeight: 500 }}>
                  {topic.title}
                </div>
              </div>
              <span className="text-xs font-bold" style={{ color: BRAND.muted, letterSpacing: "0.05em" }}>
                {topic.id.toUpperCase()}
              </span>
              <ChevronRight size={16} color={BRAND.muted} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ============ MODULE PLAYER ============
const ModulePlayer = ({ moduleId, onBack, user }) => {
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(new Set([0]));
  const [showQuiz, setShowQuiz] = useState(false);

  // Modules with full content built; others show placeholder
  const phase = PHASES.find(p => p.id === moduleId);
  const FULL_MODULES = {
    "plan-review": MODULE_PLAN_REVIEW,
    "project-sheet": MODULE_PROJECT_SHEET,
    "permits-811": MODULE_PERMITS_811,
    "excavation": MODULE_EXCAVATION
  };
  const hasFullContent = !!FULL_MODULES[moduleId];
  const mod = hasFullContent ? FULL_MODULES[moduleId] : null;

  // Check if this is a GM topic (g101, g201, etc.)
  let gmTopic = null;
  let gmSection = null;
  if (!phase && !hasFullContent) {
    for (const section of GM_TRACK) {
      const found = section.topics.find(t => t.id === moduleId);
      if (found) {
        gmTopic = found;
        gmSection = section;
        break;
      }
    }
  }

  if (!hasFullContent) {
    // GM topic placeholder
    if (gmTopic && gmSection) {
      const Icon = gmSection.icon;
      const sectionIdx = GM_TRACK.findIndex(s => s.id === gmSection.id);
      const topicIdx = gmSection.topics.findIndex(t => t.id === moduleId);
      return (
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Button onClick={onBack} variant="ghost" icon={ChevronLeft} size="sm">Back to dashboard</Button>
          <Card style={{ marginTop: "1.5rem", padding: "3rem 2rem" }}>
            <div className="flex items-start gap-5 mb-6">
              <div
                className="rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ width: 64, height: 64, backgroundColor: BRAND.navy, color: "#fff" }}
              >
                <Icon size={30} strokeWidth={2} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Pill color={BRAND.navy} bg={BRAND.lightBlue}>GM ADVANCED</Pill>
                  <span className="text-xs font-bold" style={{ color: BRAND.muted }}>
                    {gmTopic.id.toUpperCase()}
                  </span>
                </div>
                <div className="text-xs font-bold mb-1" style={{ color: BRAND.muted, letterSpacing: "0.06em" }}>
                  SECTION {String(sectionIdx + 1).padStart(2, "0")} \u2014 {gmSection.title.toUpperCase()}
                </div>
                <h2 className="font-black" style={{ fontSize: "1.625rem", color: BRAND.ink, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
                  {gmTopic.title}
                </h2>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${BRAND.border}`, paddingTop: "1.5rem", marginTop: "0.5rem" }}>
              <div
                className="rounded-lg p-5"
                style={{ backgroundColor: BRAND.lightBlue }}
              >
                <div className="flex items-start gap-3">
                  <AlertCircle size={20} color={BRAND.navy} strokeWidth={2.4} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold mb-1" style={{ color: BRAND.navy, fontSize: "0.9375rem" }}>
                      Content not yet built
                    </div>
                    <p style={{ color: BRAND.text, fontSize: "0.9375rem", lineHeight: 1.6 }}>
                      This topic is part of the planned GM Advanced curriculum. Lesson content, interactive elements, and assessment questions will be developed in collaboration with company subject-matter experts and source documents.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-bold mb-3" style={{ fontSize: "1rem", color: BRAND.ink }}>
                  Section context
                </h3>
                <p style={{ color: BRAND.text, fontSize: "0.9375rem", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                  {gmSection.description}
                </p>

                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: BRAND.muted }}>
                  Other topics in this section
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {gmSection.topics.map((t, i) => {
                    const isCurrent = t.id === moduleId;
                    return (
                      <div
                        key={t.id}
                        className="px-3 py-2 rounded-md flex items-center gap-2"
                        style={{
                          backgroundColor: isCurrent ? BRAND.lightBlue : "#FBFCFE",
                          border: `1px solid ${isCurrent ? BRAND.blue : BRAND.border}`,
                          fontSize: "0.875rem",
                          color: isCurrent ? BRAND.navy : BRAND.text,
                          fontWeight: isCurrent ? 600 : 400
                        }}
                      >
                        <span className="text-xs font-bold" style={{ color: BRAND.muted, minWidth: 32 }}>
                          {t.id.toUpperCase()}
                        </span>
                        <span>{t.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <Button onClick={onBack}>Return to dashboard</Button>
            </div>
          </Card>
        </div>
      );
    }

    // Phase module placeholder
    if (phase) {
      const groupCfg = {
        "Pre-Construction": { color: BRAND.blue, label: "PRE-CONSTRUCTION" },
        "Construction": { color: BRAND.navy, label: "CONSTRUCTION" },
        "Closeout": { color: BRAND.success, label: "CLOSEOUT" }
      }[phase.group] || { color: BRAND.muted, label: "FOUNDATION" };
      return (
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Button onClick={onBack} variant="ghost" icon={ChevronLeft} size="sm">Back to dashboard</Button>
          <Card style={{ marginTop: "1.5rem", textAlign: "center", padding: "3rem 2rem" }}>
            <div
              className="rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ width: 72, height: 72, backgroundColor: BRAND.lightBlue, color: BRAND.navy }}
            >
              <phase.icon size={36} strokeWidth={2} />
            </div>
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: groupCfg.color }}>
              {groupCfg.label}
            </div>
            <h2 className="font-black mb-2" style={{ fontSize: "1.5rem", color: BRAND.ink }}>{phase.title}</h2>
            <p style={{ color: BRAND.muted, fontSize: "0.9375rem", marginBottom: "1.5rem", maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
              This module is planned but not yet built. The structure mirrors the corresponding section of the Blue Haven project sheet and PM checklist.
            </p>
            <div style={{ display: "inline-block", textAlign: "left", marginBottom: "2rem" }}>
              <Pill color={BRAND.navy} bg={BRAND.lightBlue}>
                Coming soon
              </Pill>
            </div>
            <div>
              <Button onClick={onBack}>Return to dashboard</Button>
            </div>
          </Card>
        </div>
      );
    }

    // Fallback: unknown module ID
    return (
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Button onClick={onBack} variant="ghost" icon={ChevronLeft} size="sm">Back to dashboard</Button>
        <Card style={{ marginTop: "1.5rem", textAlign: "center", padding: "3rem 2rem" }}>
          <h2 className="font-black mb-2" style={{ fontSize: "1.5rem", color: BRAND.ink }}>Module not found</h2>
          <Button onClick={onBack}>Return to dashboard</Button>
        </Card>
      </div>
    );
  }

  const lessons = mod.lessons;
  const activeLesson = lessons[activeLessonIdx];
  const allLessonsComplete = completedLessons.size >= lessons.length;

  if (showQuiz) {
    return <QuizView quiz={mod.quiz} onClose={() => setShowQuiz(false)} onComplete={onBack} />;
  }

  const markCompleteAndNext = () => {
    setCompletedLessons(prev => new Set([...prev, activeLessonIdx]));
    if (activeLessonIdx < lessons.length - 1) {
      setActiveLessonIdx(activeLessonIdx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <Button onClick={onBack} variant="ghost" icon={ChevronLeft} size="sm">Back to dashboard</Button>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 mt-4">
        {/* Sidebar */}
        <div>
          <Card padding="1.25rem" style={{ position: "sticky", top: "5rem" }}>
            <div className="text-xs font-bold mb-1" style={{ color: BRAND.muted, letterSpacing: "0.08em" }}>
              MODULE
            </div>
            <h3 className="font-bold mb-4" style={{ fontSize: "1rem", color: BRAND.ink, lineHeight: 1.3 }}>
              {mod.title}
            </h3>
            <ProgressBar value={(completedLessons.size / lessons.length) * 100} />
            <div className="text-xs font-semibold mt-2 mb-5" style={{ color: BRAND.muted }}>
              {completedLessons.size} of {lessons.length} lessons
            </div>

            <div className="space-y-1">
              {lessons.map((l, i) => {
                const done = completedLessons.has(i);
                const active = i === activeLessonIdx;
                return (
                  <button
                    key={l.id}
                    onClick={() => setActiveLessonIdx(i)}
                    className="w-full flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all"
                    style={{
                      backgroundColor: active ? BRAND.lightBlue : "transparent",
                      color: active ? BRAND.navy : BRAND.text,
                      border: active ? `1px solid ${BRAND.blue}40` : `1px solid transparent`
                    }}
                    onMouseEnter={(e) => { if (!active) e.currentTarget.style.backgroundColor = "#F8FAFC"; }}
                    onMouseLeave={(e) => { if (!active) e.currentTarget.style.backgroundColor = "transparent"; }}
                  >
                    <div className="mt-0.5">
                      {done
                        ? <CheckCircle2 size={16} color={BRAND.success} strokeWidth={2.4} />
                        : <Circle size={16} color={active ? BRAND.blue : BRAND.muted} strokeWidth={2} />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold" style={{ color: BRAND.muted }}>
                        {l.id}
                      </div>
                      <div className="text-sm font-semibold leading-tight">{l.title}</div>
                      <div className="text-xs mt-0.5" style={{ color: BRAND.muted }}>
                        {l.duration} min
                      </div>
                    </div>
                  </button>
                );
              })}

              <button
                onClick={() => allLessonsComplete && setShowQuiz(true)}
                disabled={!allLessonsComplete}
                className="w-full flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all"
                style={{
                  backgroundColor: allLessonsComplete ? BRAND.navy : "#F3F4F6",
                  color: allLessonsComplete ? "#fff" : BRAND.muted,
                  cursor: allLessonsComplete ? "pointer" : "not-allowed",
                  marginTop: "0.5rem"
                }}
              >
                <div className="mt-0.5">
                  {allLessonsComplete
                    ? <ClipboardCheck size={16} color="#fff" strokeWidth={2.4} />
                    : <Lock size={16} strokeWidth={2.4} />
                  }
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold">Module Quiz</div>
                  <div className="text-xs opacity-80">{mod.quiz.length} questions \u2022 80% to pass</div>
                </div>
              </button>
            </div>
          </Card>
        </div>

        {/* Main lesson content */}
        <div>
          <Card padding="2.5rem">
            <div className="text-xs font-bold mb-2" style={{ color: BRAND.blue, letterSpacing: "0.1em" }}>
              LESSON {activeLessonIdx + 1} OF {lessons.length}
            </div>
            <h1 className="font-black mb-3" style={{ fontSize: "2rem", color: BRAND.ink, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              {activeLesson.title}
            </h1>
            <div className="flex items-center gap-3 mb-8" style={{ color: BRAND.muted, fontSize: "0.875rem" }}>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {activeLesson.duration} min read</span>
            </div>

            <div className="prose prose-lg max-w-none">
              {activeLesson.content.map((block, i) => {
                if (block.type === "p") {
                  return (
                    <p key={i} style={{ fontSize: "1.0625rem", lineHeight: 1.75, color: BRAND.text, marginBottom: "1.25rem" }}>
                      {block.text}
                    </p>
                  );
                }
                if (block.type === "h") {
                  return (
                    <h3 key={i} className="font-bold" style={{ fontSize: "1.25rem", color: BRAND.ink, marginTop: "1.75rem", marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === "ul") {
                  return (
                    <ul key={i} style={{ marginBottom: "1.25rem", paddingLeft: "1.25rem" }}>
                      {block.items.map((item, j) => (
                        <li key={j} style={{ fontSize: "1rem", lineHeight: 1.7, color: BRAND.text, marginBottom: "0.5rem" }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "ol") {
                  return (
                    <ol key={i} style={{ marginBottom: "1.25rem", paddingLeft: "1.25rem" }}>
                      {block.items.map((item, j) => (
                        <li key={j} style={{ fontSize: "1rem", lineHeight: 1.7, color: BRAND.text, marginBottom: "0.5rem" }}>
                          {item}
                        </li>
                      ))}
                    </ol>
                  );
                }
                if (block.type === "callout") {
                  return (
                    <Callout key={i} variant={block.variant} title={block.title}>
                      {block.text}
                    </Callout>
                  );
                }
                if (block.type === "overview") {
                  // Module overview / Key takeaways styled card
                  // block: { type: "overview", variant: "intro" | "takeaways", title?, items: [string|{icon, text}] }
                  const isIntro = block.variant !== "takeaways";
                  const accent = isIntro ? BRAND.blue : BRAND.success;
                  const HeaderIcon = isIntro ? BookOpen : Award;
                  const titleText = block.title || (isIntro ? "What this module covers" : "Key takeaways");
                  return (
                    <div
                      key={i}
                      className="my-6 rounded-2xl overflow-hidden"
                      style={{
                        border: `1px solid ${BRAND.border}`,
                        backgroundColor: "#fff",
                        boxShadow: "0 4px 18px rgba(14,61,124,0.06)"
                      }}
                    >
                      <div
                        className="px-5 py-3 flex items-center gap-2.5"
                        style={{
                          backgroundColor: isIntro ? BRAND.lightBlue : "#ECFDF5",
                          borderBottom: `1px solid ${BRAND.border}`
                        }}
                      >
                        <HeaderIcon size={18} color={accent} strokeWidth={2.4} />
                        <span
                          className="font-black uppercase"
                          style={{ color: accent, fontSize: "0.75rem", letterSpacing: "0.1em" }}
                        >
                          {titleText}
                        </span>
                      </div>
                      <div className="px-5 py-4">
                        {block.items.map((item, j) => {
                          const text = typeof item === "string" ? item : item.text;
                          const ItemIcon = (typeof item === "object" && item.icon) || (isIntro ? CheckCircle2 : Star);
                          return (
                            <div key={j} className="flex items-start gap-3" style={{ paddingTop: j === 0 ? 0 : "0.65rem" }}>
                              <div className="flex-shrink-0 mt-0.5">
                                <ItemIcon size={18} color={accent} strokeWidth={2.4} />
                              </div>
                              <span style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: BRAND.text }}>
                                {text}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
                if (block.type === "iconlist") {
                  // Icon-prefixed list \u2014 each item is { icon, text } or { icon, title, text }
                  // block: { type: "iconlist", tone?: "default"|"warn"|"danger", items: [...] }
                  const tone = block.tone || "default";
                  const tonecfg = {
                    default: { color: BRAND.blue, bg: BRAND.lightBlue },
                    warn:    { color: "#B45309", bg: "#FEF3E0" },
                    danger:  { color: BRAND.danger, bg: "#FEF2F2" },
                    success: { color: BRAND.success, bg: "#ECFDF5" }
                  }[tone];
                  return (
                    <div key={i} className="my-4 space-y-2.5">
                      {block.items.map((item, j) => {
                        const ItemIcon = item.icon || AlertCircle;
                        return (
                          <div
                            key={j}
                            className="flex items-start gap-3 px-4 py-3 rounded-lg"
                            style={{
                              backgroundColor: "#FBFCFE",
                              border: `1px solid ${BRAND.border}`
                            }}
                          >
                            <div
                              className="flex-shrink-0 rounded-md flex items-center justify-center"
                              style={{
                                width: 32, height: 32,
                                backgroundColor: tonecfg.bg,
                                color: tonecfg.color
                              }}
                            >
                              <ItemIcon size={16} strokeWidth={2.4} />
                            </div>
                            <div className="flex-1 min-w-0">
                              {item.title && (
                                <div className="font-bold mb-0.5" style={{ color: BRAND.ink, fontSize: "0.9375rem" }}>
                                  {item.title}
                                </div>
                              )}
                              <div style={{ fontSize: "0.9375rem", color: BRAND.text, lineHeight: 1.55 }}>
                                {item.text}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                }
                return null;
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-6" style={{ borderTop: `1px solid ${BRAND.border}` }}>
              <Button
                variant="secondary"
                icon={ChevronLeft}
                disabled={activeLessonIdx === 0}
                onClick={() => setActiveLessonIdx(Math.max(0, activeLessonIdx - 1))}
              >
                Previous
              </Button>
              {activeLessonIdx < lessons.length - 1 ? (
                <Button onClick={markCompleteAndNext}>
                  Mark complete &amp; continue <ChevronRight size={16} />
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setCompletedLessons(prev => new Set([...prev, activeLessonIdx]));
                    setShowQuiz(true);
                  }}
                  icon={ClipboardCheck}
                >
                  Complete \u2014 Take quiz
                </Button>
              )}
            </div>
          </Card>

          {/* Live Checklist Reference */}
          {activeLessonIdx === lessons.length - 1 && (
            <Card padding="2rem" style={{ marginTop: "1.5rem" }}>
              <div className="flex items-center gap-2 mb-1">
                <ClipboardCheck size={18} color={BRAND.navy} />
                <h3 className="font-black" style={{ fontSize: "1.125rem", color: BRAND.ink }}>
                  Field Checklist Reference
                </h3>
              </div>
              <p style={{ color: BRAND.muted, fontSize: "0.875rem", marginBottom: "1.5rem" }}>
                These are the exact items you'll be signed off on for the Plan Review &amp; Layout phase.
              </p>
              {mod.checklist.map((section, i) => (
                <div key={i} className="mb-5 last:mb-0">
                  <div
                    className="text-xs font-black uppercase tracking-wider mb-2.5 pb-2"
                    style={{ color: BRAND.navy, borderBottom: `2px solid ${BRAND.lightBlue}` }}
                  >
                    {section.section}
                  </div>
                  <div className="space-y-1.5">
                    {section.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-2.5 py-1">
                        <div
                          className="mt-1 rounded flex-shrink-0"
                          style={{ width: 14, height: 14, border: `1.5px solid ${BRAND.muted}` }}
                        />
                        <span style={{ fontSize: "0.875rem", color: BRAND.text, lineHeight: 1.5 }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

// ============ QUIZ VIEW ============
const QuizView = ({ quiz, onClose, onComplete }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const q = quiz[currentQ];
  const userAnswer = answers[q.id];

  const setAnswer = (val) => setAnswers({ ...answers, [q.id]: val });

  const score = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    quiz.forEach(question => {
      const ans = answers[question.id];
      if (question.type === "single" && ans === question.correct) correct++;
      if (question.type === "multi") {
        const correctSet = new Set(question.correctMulti);
        const userSet = new Set(ans || []);
        if (correctSet.size === userSet.size && [...correctSet].every(x => userSet.has(x))) correct++;
      }
    });
    return Math.round((correct / quiz.length) * 100);
  }, [submitted, answers, quiz]);

  if (submitted) {
    const passed = score >= 80;
    return (
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Card padding="3rem" style={{ textAlign: "center" }}>
          <div
            className="rounded-full flex items-center justify-center mx-auto mb-6"
            style={{
              width: 96, height: 96,
              backgroundColor: passed ? "#ECFDF5" : "#FEF2F2",
              color: passed ? BRAND.success : BRAND.danger
            }}
          >
            {passed ? <Award size={48} strokeWidth={2} /> : <X size={48} strokeWidth={2} />}
          </div>
          <h1 className="font-black mb-3" style={{ fontSize: "2rem", color: BRAND.ink, letterSpacing: "-0.02em" }}>
            {passed ? "Module passed!" : "Not quite there yet"}
          </h1>
          <div className="font-black mb-2" style={{ fontSize: "3.5rem", color: passed ? BRAND.success : BRAND.danger, lineHeight: 1 }}>
            {score}%
          </div>
          <p style={{ color: BRAND.muted, fontSize: "1.0625rem", marginBottom: "2rem" }}>
            {passed
              ? "Great work. The Plan Review & Layout phase is now complete on your record."
              : "You need 80% to pass. Review the lessons and try again \u2014 the questions you missed have explanations below."}
          </p>

          <div style={{ textAlign: "left", marginBottom: "2rem" }}>
            {quiz.map((question, i) => {
              const ans = answers[question.id];
              const isCorrect = question.type === "single"
                ? ans === question.correct
                : (() => {
                    const correctSet = new Set(question.correctMulti);
                    const userSet = new Set(ans || []);
                    return correctSet.size === userSet.size && [...correctSet].every(x => userSet.has(x));
                  })();

              return (
                <div
                  key={i}
                  className="p-4 mb-3 rounded-lg"
                  style={{ backgroundColor: isCorrect ? "#ECFDF5" : "#FEF2F2", borderLeft: `4px solid ${isCorrect ? BRAND.success : BRAND.danger}` }}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {isCorrect
                      ? <CheckCircle2 size={18} color={BRAND.success} strokeWidth={2.4} className="mt-0.5" />
                      : <X size={18} color={BRAND.danger} strokeWidth={2.4} className="mt-0.5" />
                    }
                    <div className="font-semibold text-sm" style={{ color: BRAND.ink }}>
                      Q{i + 1}: {question.prompt}
                    </div>
                  </div>
                  <div style={{ fontSize: "0.875rem", color: BRAND.text, lineHeight: 1.6, paddingLeft: "1.625rem" }}>
                    {question.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center gap-3">
            <Button variant="secondary" onClick={onComplete}>Back to dashboard</Button>
            {!passed && <Button onClick={() => { setSubmitted(false); setCurrentQ(0); setAnswers({}); }}>Retry quiz</Button>}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <Button onClick={onClose} variant="ghost" icon={ChevronLeft} size="sm">Back to module</Button>
        <div className="text-sm font-bold" style={{ color: BRAND.muted }}>
          Question {currentQ + 1} of {quiz.length}
        </div>
      </div>

      <ProgressBar value={((currentQ + 1) / quiz.length) * 100} height={8} />

      <Card padding="2.5rem" style={{ marginTop: "2rem" }}>
        <div className="text-xs font-bold mb-2" style={{ color: BRAND.blue, letterSpacing: "0.1em" }}>
          {q.type === "multi" ? "MULTI-SELECT" : "SINGLE ANSWER"}
        </div>
        <h2 className="font-black mb-6" style={{ fontSize: "1.375rem", color: BRAND.ink, lineHeight: 1.35 }}>
          {q.prompt}
        </h2>

        <div className="space-y-2.5">
          {q.choices.map((choice, i) => {
            const selected = q.type === "single"
              ? userAnswer === i
              : (userAnswer || []).includes(i);
            return (
              <button
                key={i}
                onClick={() => {
                  if (q.type === "single") {
                    setAnswer(i);
                  } else {
                    const cur = userAnswer || [];
                    setAnswer(cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i]);
                  }
                }}
                className="w-full flex items-start gap-3 px-5 py-4 rounded-xl text-left transition-all"
                style={{
                  backgroundColor: selected ? BRAND.lightBlue : "#fff",
                  border: `1.5px solid ${selected ? BRAND.blue : BRAND.border}`
                }}
                onMouseEnter={(e) => { if (!selected) e.currentTarget.style.borderColor = BRAND.blue + "80"; }}
                onMouseLeave={(e) => { if (!selected) e.currentTarget.style.borderColor = BRAND.border; }}
              >
                <div
                  className="flex-shrink-0 mt-0.5 flex items-center justify-center"
                  style={{
                    width: 22, height: 22,
                    borderRadius: q.type === "single" ? "50%" : 5,
                    border: `2px solid ${selected ? BRAND.blue : BRAND.muted}`,
                    backgroundColor: selected ? BRAND.blue : "#fff"
                  }}
                >
                  {selected && (q.type === "single"
                    ? <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#fff" }} />
                    : <CheckCircle2 size={14} color="#fff" strokeWidth={3} />
                  )}
                </div>
                <span style={{ fontSize: "0.9375rem", color: BRAND.text, lineHeight: 1.5 }}>
                  {choice}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between mt-8 pt-6" style={{ borderTop: `1px solid ${BRAND.border}` }}>
          <Button
            variant="secondary"
            icon={ChevronLeft}
            disabled={currentQ === 0}
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
          >
            Previous
          </Button>
          {currentQ < quiz.length - 1 ? (
            <Button
              onClick={() => setCurrentQ(currentQ + 1)}
              disabled={userAnswer === undefined || (Array.isArray(userAnswer) && userAnswer.length === 0)}
            >
              Next <ChevronRight size={16} />
            </Button>
          ) : (
            <Button
              onClick={() => setSubmitted(true)}
              disabled={userAnswer === undefined || (Array.isArray(userAnswer) && userAnswer.length === 0)}
              icon={ClipboardCheck}
            >
              Submit quiz
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

// ============ TRAINING TAB (alternate view of all phases) ============
const TrainingView = ({ onOpenModule }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="font-black" style={{ fontSize: "2rem", color: BRAND.ink, letterSpacing: "-0.02em" }}>
          My Training
        </h1>
        <p style={{ color: BRAND.muted, fontSize: "1rem", marginTop: 4 }}>
          All assigned modules across the Foundation curriculum.
        </p>
      </div>

      <Card padding="0">
        <div style={{ borderBottom: `1px solid ${BRAND.border}`, padding: "1rem 1.5rem" }}>
          <div className="grid grid-cols-12 gap-4 text-xs font-bold uppercase tracking-wider" style={{ color: BRAND.muted }}>
            <div className="col-span-1">#</div>
            <div className="col-span-5">Phase</div>
            <div className="col-span-2">Time</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Progress</div>
          </div>
        </div>
        {PHASES.map((phase, i) => {
          const Icon = phase.icon;
          return (
            <div
              key={phase.id}
              onClick={() => onOpenModule(phase.id)}
              className="grid grid-cols-12 gap-4 items-center cursor-pointer transition-all"
              style={{
                padding: "1rem 1.5rem",
                borderBottom: i < PHASES.length - 1 ? `1px solid ${BRAND.border}` : "none"
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BRAND.lightBlue + "60"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
            >
              <div className="col-span-1 font-black" style={{ color: BRAND.muted, fontSize: "0.875rem" }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-5 flex items-center gap-3">
                <div
                  className="rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ width: 36, height: 36, backgroundColor: BRAND.lightBlue, color: BRAND.navy }}
                >
                  <Icon size={18} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="font-bold" style={{ color: BRAND.ink, fontSize: "0.9375rem" }}>{phase.title}</div>
                  <div style={{ color: BRAND.muted, fontSize: "0.8125rem" }}>
                    {phase.lessons} lessons{phase.items > 0 ? ` \u2022 ${phase.items} checklist items` : ""}
                  </div>
                </div>
              </div>
              <div className="col-span-2" style={{ color: BRAND.text, fontSize: "0.875rem" }}>
                {phase.est} min
              </div>
              <div className="col-span-2">
                <Pill
                  color={phase.status === "completed" ? BRAND.success : phase.status === "in_progress" ? BRAND.warning : BRAND.muted}
                  bg={phase.status === "completed" ? "#ECFDF5" : phase.status === "in_progress" ? "#FEF3C7" : "#F3F4F6"}
                >
                  {phase.status === "completed" ? "Completed" : phase.status === "in_progress" ? "In progress" : "Not started"}
                </Pill>
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <div className="flex-1"><ProgressBar value={phase.progress} /></div>
                <span style={{ fontSize: "0.75rem", color: BRAND.muted, fontWeight: 600, minWidth: 32 }}>{phase.progress}%</span>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

// ============ REFERENCE LIBRARY ============
const LibraryView = () => {
  const items = [
    { title: "Pool Surfaces \u2014 Plaster Problems & Solutions", category: "Troubleshooting", tag: "Pebble" },
    { title: "Shotcrete Curing (ASA Position Statement)", category: "Standards", tag: "Gunite" },
    { title: "PHTA / ANSI Pool Barrier & Safety Codes", category: "Codes", tag: "Compliance" },
    { title: "PHTA / ANSI Energy Code Worksheet", category: "Codes", tag: "Equipment" },
    { title: "Project Sheet \u2014 Quick Reference", category: "Operations", tag: "All Phases" },
    { title: "Buildertrend \u2192 Project Sheet Data Flow", category: "Operations", tag: "All Phases" },
    { title: "Blue Haven Standard Excavation Tolerances", category: "Standards", tag: "Excavation" },
    { title: "Steel Specs by Pool Depth", category: "Standards", tag: "Steel" },
    { title: "Equipment Pad Setback Requirements", category: "Standards", tag: "Layout" },
    { title: "Pre-Plaster Inspection Walkthrough Script", category: "CM Tools", tag: "Pebble" },
    { title: "Welcome Email Template", category: "CM Tools", tag: "Pre-Construction" },
    { title: "Daily Log Template", category: "Forms", tag: "All Phases" },
    { title: "Change Order Template", category: "Forms", tag: "All Phases" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="font-black" style={{ fontSize: "2rem", color: BRAND.ink, letterSpacing: "-0.02em" }}>
          Reference Library
        </h1>
        <p style={{ color: BRAND.muted, fontSize: "1rem", marginTop: 4 }}>
          Standards, troubleshooting guides, and field forms \u2014 always available.
        </p>
      </div>

      <div className="mb-6 relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" color={BRAND.muted} />
        <input
          placeholder="Search the library..."
          className="w-full pl-12 pr-4 py-3.5 rounded-xl"
          style={{
            border: `1px solid ${BRAND.border}`,
            backgroundColor: "#fff",
            fontSize: "0.9375rem",
            outline: "none"
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <Card key={i} style={{ cursor: "pointer" }}>
            <div className="flex items-start justify-between mb-3">
              <div
                className="rounded-lg flex items-center justify-center"
                style={{ width: 40, height: 40, backgroundColor: BRAND.lightBlue, color: BRAND.navy }}
              >
                <FileText size={20} strokeWidth={2.2} />
              </div>
              <Pill color={BRAND.muted} bg="#F3F4F6">{item.tag}</Pill>
            </div>
            <div className="text-xs font-bold mb-1.5" style={{ color: BRAND.blue, letterSpacing: "0.05em" }}>
              {item.category.toUpperCase()}
            </div>
            <h3 className="font-bold" style={{ fontSize: "0.9375rem", color: BRAND.ink, lineHeight: 1.35 }}>
              {item.title}
            </h3>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ============ ADMIN VIEW ============
const AdminView = ({ user }) => {
  const [adminTab, setAdminTab] = useState("users");

  const tabs = [
    { id: "users", label: "Users", icon: Users },
    { id: "modules", label: "Modules", icon: BookOpen },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="font-black" style={{ fontSize: "2rem", color: BRAND.ink, letterSpacing: "-0.02em" }}>
          Admin
        </h1>
        <p style={{ color: BRAND.muted, fontSize: "1rem", marginTop: 4 }}>
          Manage users, content, and view program performance.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6" style={{ borderBottom: `1px solid ${BRAND.border}` }}>
        {tabs.map(tab => {
          const active = adminTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id)}
              className="flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-all"
              style={{
                color: active ? BRAND.navy : BRAND.muted,
                borderBottom: active ? `2.5px solid ${BRAND.navy}` : "2.5px solid transparent",
                marginBottom: -1
              }}
            >
              <Icon size={16} strokeWidth={2.4} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {adminTab === "users" && <AdminUsers />}
      {adminTab === "modules" && <AdminModules />}
      {adminTab === "reports" && <AdminReports />}
      {adminTab === "settings" && <AdminSettings />}
    </div>
  );
};

const AdminUsers = () => (
  <div>
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" color={BRAND.muted} />
          <input
            placeholder="Search users..."
            className="pl-9 pr-4 py-2 rounded-lg"
            style={{ border: `1px solid ${BRAND.border}`, fontSize: "0.875rem", outline: "none", width: 280 }}
          />
        </div>
      </div>
      <Button icon={Plus}>Add user</Button>
    </div>
    <Card padding="0">
      <div style={{ borderBottom: `1px solid ${BRAND.border}`, padding: "0.875rem 1.5rem" }}>
        <div className="grid grid-cols-12 gap-4 text-xs font-bold uppercase tracking-wider" style={{ color: BRAND.muted }}>
          <div className="col-span-4">Name</div>
          <div className="col-span-3">Email</div>
          <div className="col-span-1">Role</div>
          <div className="col-span-2">Manager</div>
          <div className="col-span-1">Progress</div>
          <div className="col-span-1"></div>
        </div>
      </div>
      {MOCK_USERS.map((u, i) => {
        const manager = MOCK_USERS.find(m => m.id === u.manager_id);
        return (
          <div
            key={u.id}
            className="grid grid-cols-12 gap-4 items-center"
            style={{
              padding: "1rem 1.5rem",
              borderBottom: i < MOCK_USERS.length - 1 ? `1px solid ${BRAND.border}` : "none"
            }}
          >
            <div className="col-span-4 flex items-center gap-3">
              <div
                className="rounded-full flex items-center justify-center font-bold text-white text-xs"
                style={{ width: 32, height: 32, backgroundColor: BRAND.blue }}
              >
                {u.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="font-semibold" style={{ color: BRAND.ink, fontSize: "0.9375rem" }}>{u.name}</div>
            </div>
            <div className="col-span-3" style={{ color: BRAND.muted, fontSize: "0.875rem" }}>{u.email}</div>
            <div className="col-span-1">
              <Pill
                color={u.role === "GM" ? BRAND.navy : u.role === "CM" ? BRAND.blue : BRAND.muted}
                bg={u.role === "GM" ? BRAND.lightBlue : u.role === "CM" ? "#DBEAFE" : "#F3F4F6"}
              >
                {u.role}
              </Pill>
            </div>
            <div className="col-span-2" style={{ color: BRAND.muted, fontSize: "0.875rem" }}>
              {manager ? manager.name : "\u2014"}
            </div>
            <div className="col-span-1" style={{ color: BRAND.text, fontSize: "0.875rem", fontWeight: 600 }}>
              {[12, 28, 0, 67, 45, 89][i] || 0}%
            </div>
            <div className="col-span-1 flex justify-end gap-1">
              <button
                className="p-1.5 rounded transition-all"
                style={{ color: BRAND.muted }}
                onMouseEnter={(e) => { e.currentTarget.style.color = BRAND.navy; e.currentTarget.style.backgroundColor = BRAND.lightBlue; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = BRAND.muted; e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                <Eye size={16} />
              </button>
              <button
                className="p-1.5 rounded transition-all"
                style={{ color: BRAND.muted }}
                onMouseEnter={(e) => { e.currentTarget.style.color = BRAND.navy; e.currentTarget.style.backgroundColor = BRAND.lightBlue; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = BRAND.muted; e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                <Edit3 size={16} />
              </button>
            </div>
          </div>
        );
      })}
    </Card>
  </div>
);

const AdminModules = () => {
  const totalGMTopics = GM_TRACK.reduce((s, sec) => s + sec.topics.length, 0);
  const totalCount = PHASES.length + totalGMTopics;
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p style={{ color: BRAND.muted, fontSize: "0.875rem" }}>
          {totalCount} total modules \u2014 {PHASES.length} Foundation phases &amp; {totalGMTopics} GM Advanced topics. 1 published, {totalCount - 1} in draft.
        </p>
        <Button icon={Plus}>New module</Button>
      </div>

      {/* Foundation phases */}
      <div className="mb-8">
        <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: BRAND.muted }}>
          Foundation curriculum \u2014 {PHASES.length} phases
        </div>
        {["Pre-Construction", "Construction", "Closeout"].map(group => {
          const phasesInGroup = PHASES.filter(p => p.group === group);
          return (
            <div key={group} className="mb-5">
              <div className="text-xs font-bold uppercase mb-2" style={{ color: BRAND.blue, letterSpacing: "0.06em" }}>
                {group} \u2014 {phasesInGroup.length}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {phasesInGroup.map((phase) => {
                  const Icon = phase.icon;
                  const isPublished = phase.id === "plan-review" || phase.id === "project-sheet" || phase.id === "excavation" || phase.id === "permits-811";
                  return (
                    <Card key={phase.id}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="rounded-lg flex items-center justify-center"
                            style={{ width: 40, height: 40, backgroundColor: BRAND.lightBlue, color: BRAND.navy }}
                          >
                            <Icon size={20} strokeWidth={2.2} />
                          </div>
                          <div>
                            <div className="text-xs font-bold" style={{ color: BRAND.muted }}>{phase.group.toUpperCase()}</div>
                            <h3 className="font-bold" style={{ fontSize: "0.9375rem", color: BRAND.ink }}>{phase.title}</h3>
                          </div>
                        </div>
                        <Pill
                          color={isPublished ? BRAND.success : BRAND.muted}
                          bg={isPublished ? "#ECFDF5" : "#F3F4F6"}
                        >
                          {isPublished ? "Published" : "Draft"}
                        </Pill>
                      </div>
                      <div className="flex items-center gap-3 mb-4" style={{ fontSize: "0.8125rem", color: BRAND.muted }}>
                        <span>{phase.lessons} lessons</span>
                        {phase.items > 0 && (
                          <>
                            <span>&middot;</span>
                            <span>{phase.items} items</span>
                          </>
                        )}
                        <span>&middot;</span>
                        <span>{phase.est} min</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" icon={Edit3}>Edit</Button>
                        <Button variant="secondary" size="sm" icon={Eye}>Preview</Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* GM Advanced sections */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: BRAND.muted }}>
          GM Advanced track \u2014 {GM_TRACK.length} sections, {totalGMTopics} topics
        </div>
        <div className="space-y-3">
          {GM_TRACK.map((section, i) => {
            const Icon = section.icon;
            return (
              <Card key={section.id}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="rounded-lg flex items-center justify-center"
                      style={{ width: 40, height: 40, backgroundColor: BRAND.navy, color: "#fff" }}
                    >
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                    <div>
                      <div className="text-xs font-bold" style={{ color: BRAND.muted }}>SECTION {String(i + 1).padStart(2, "0")}</div>
                      <h3 className="font-bold" style={{ fontSize: "0.9375rem", color: BRAND.ink }}>{section.title}</h3>
                    </div>
                  </div>
                  <Pill color={BRAND.muted} bg="#F3F4F6">{section.topics.length} topics</Pill>
                </div>
                <p style={{ color: BRAND.muted, fontSize: "0.8125rem", marginBottom: "0.75rem", lineHeight: 1.5 }}>
                  {section.description}
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" icon={Eye}>View topics</Button>
                  <Button variant="secondary" size="sm" icon={Edit3}>Manage</Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const AdminReports = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
        { label: "Active trainees", value: "6", trend: "+2 this month", color: BRAND.blue },
        { label: "Avg completion rate", value: "47%", trend: "+12% MoM", color: BRAND.success },
        { label: "Avg quiz score", value: "84%", trend: "Stable", color: BRAND.warning },
        { label: "Modules published", value: `1 / ${PHASES.length + GM_TRACK.reduce((s, sec) => s + sec.topics.length, 0)}`, trend: `${PHASES.length - 1} phases + ${GM_TRACK.reduce((s, sec) => s + sec.topics.length, 0)} GM topics`, color: BRAND.muted }
      ].map((stat, i) => (
        <Card key={i}>
          <div style={{ color: BRAND.muted, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.06em" }}>
            {stat.label.toUpperCase()}
          </div>
          <div className="font-black mt-2" style={{ fontSize: "1.875rem", color: BRAND.ink }}>{stat.value}</div>
          <div style={{ color: stat.color, fontSize: "0.75rem", fontWeight: 600, marginTop: 4 }}>{stat.trend}</div>
        </Card>
      ))}
    </div>

    <Card>
      <h3 className="font-bold mb-4" style={{ fontSize: "1.0625rem", color: BRAND.ink }}>
        Completion by phase
      </h3>
      <div className="space-y-3">
        {PHASES.slice(0, 6).map((phase, i) => {
          const completion = [83, 17, 0, 0, 0, 0][i];
          return (
            <div key={phase.id} className="flex items-center gap-4">
              <div style={{ width: 220, fontSize: "0.875rem", color: BRAND.text, fontWeight: 500 }}>
                {phase.title}
              </div>
              <div className="flex-1"><ProgressBar value={completion} height={10} /></div>
              <div style={{ width: 50, fontSize: "0.875rem", fontWeight: 700, color: BRAND.navy, textAlign: "right" }}>
                {completion}%
              </div>
            </div>
          );
        })}
      </div>
    </Card>

    <Card>
      <h3 className="font-bold mb-4" style={{ fontSize: "1.0625rem", color: BRAND.ink }}>
        Quiz performance \u2014 Plan Review &amp; Layout
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "First-attempt pass rate", value: "67%" },
          { label: "Avg time to complete", value: "82 min" },
          { label: "Most-missed question", value: "Q3 (multi-select)" }
        ].map((m, i) => (
          <div key={i} style={{ padding: "1rem", backgroundColor: BRAND.lightBlue, borderRadius: 10 }}>
            <div style={{ color: BRAND.navy, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em" }}>
              {m.label.toUpperCase()}
            </div>
            <div className="font-black mt-1" style={{ fontSize: "1.25rem", color: BRAND.ink }}>{m.value}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const AdminSettings = () => (
  <Card padding="2rem">
    <h3 className="font-bold mb-4" style={{ fontSize: "1.0625rem", color: BRAND.ink }}>
      Integrations
    </h3>
    <div className="space-y-3">
      {[
        { name: "Google Sign-In", status: "Connected", color: BRAND.success },
        { name: "Microsoft Sign-In", status: "Not connected", color: BRAND.muted },
        { name: "Google Sheets database", status: "Demo data", color: BRAND.warning },
        { name: "Email notifications (Resend)", status: "Not connected", color: BRAND.muted }
      ].map((s, i) => (
        <div key={i} className="flex items-center justify-between py-3" style={{ borderBottom: i < 3 ? `1px solid ${BRAND.border}` : "none" }}>
          <div className="font-semibold" style={{ color: BRAND.ink, fontSize: "0.9375rem" }}>{s.name}</div>
          <Pill color={s.color} bg={s.color === BRAND.success ? "#ECFDF5" : s.color === BRAND.warning ? "#FEF3C7" : "#F3F4F6"}>
            {s.status}
          </Pill>
        </div>
      ))}
    </div>
  </Card>
);

// ============ MAIN APP ============
export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [activeModuleId, setActiveModuleId] = useState(null);

  if (!user) return <LoginPage onLogin={setUser} />;

  if (activeModuleId) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: BRAND.bg }}>
        <TopNav user={user} view={view} onView={(v) => { setView(v); setActiveModuleId(null); }} onLogout={() => setUser(null)} />
        <ModulePlayer
          moduleId={activeModuleId}
          onBack={() => setActiveModuleId(null)}
          user={user}
        />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: BRAND.bg, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      <TopNav user={user} view={view} onView={setView} onLogout={() => setUser(null)} />
      {view === "dashboard" && <Dashboard user={user} onOpenModule={setActiveModuleId} onView={setView} />}
      {view === "training" && <TrainingView onOpenModule={setActiveModuleId} />}
      {view === "library" && <LibraryView />}
      {view === "admin" && <AdminView user={user} />}
    </div>
  );
}
