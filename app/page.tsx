"use client";

import { useState } from "react";
import Image from "next/image";
import jarvisLogo from "../jarvislogo.png";
import {
  Activity,
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Bot,
  Check,
  ChevronDown,
  CircleDot,
  Command,
  Cpu,
  Fingerprint,
  GitBranch,
  Layers3,
  LockKeyhole,
  Menu,
  Orbit,
  PanelLeft,
  Radio,
  ScanLine,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const inviteUrl = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL;
const supportUrl = process.env.NEXT_PUBLIC_DISCORD_SUPPORT_SERVER;

const features: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tag: string;
}[] = [
  {
    number: "01",
    title: "Server management",
    description:
      "Bring the everyday tools for running a server into one considered, connected experience.",
    icon: Server,
    tag: "THE FOUNDATION",
  },
  {
    number: "02",
    title: "Security center",
    description:
      "A dedicated layer for the safeguards and oversight that help a community feel at home.",
    icon: ShieldCheck,
    tag: "BUILT FOR TRUST",
  },
  {
    number: "03",
    title: "Community management",
    description:
      "Give your people and your spaces a more thoughtful way to work together.",
    icon: UsersRound,
    tag: "PEOPLE FIRST",
  },
  {
    number: "04",
    title: "Automation engine",
    description:
      "Create room for the repeatable work, with automation as a core part of the vision.",
    icon: Workflow,
    tag: "LESS BUSYWORK",
  },
  {
    number: "05",
    title: "Modular applications",
    description:
      "A flexible architecture designed to grow with the unique needs of each server.",
    icon: Layers3,
    tag: "MADE TO EXTEND",
  },
  {
    number: "06",
    title: "Centralized control",
    description:
      "Bring connected systems together under a single, coherent way to manage your space.",
    icon: Settings2,
    tag: "ONE PLACE",
  },
];

const systems: { title: string; icon: LucideIcon; detail: string }[] = [
  { title: "Security Center", icon: ShieldCheck, detail: "Protection & trust" },
  { title: "Server Manager", icon: Server, detail: "Spaces & settings" },
  { title: "Community Manager", icon: UsersRound, detail: "People & roles" },
  { title: "Automation Engine", icon: Workflow, detail: "Workflows & logic" },
  { title: "Application Manager", icon: Layers3, detail: "Modules & tools" },
];

function InviteAction({
  className,
  showPlaceholder = true,
}: {
  className: string;
  showPlaceholder?: boolean;
}) {
  return (
    <div className="invite-action-wrap">
      {inviteUrl ? (
        <a
          className={className}
          href={inviteUrl}
          target="_blank"
          rel="noreferrer"
        >
          Invite JARVIS <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      ) : (
        <button
          className={`${className} invite-disabled`}
          type="button"
          disabled
          title="Set NEXT_PUBLIC_DISCORD_INVITE_URL to enable the invite link."
        >
          Invite JARVIS <ArrowUpRight aria-hidden="true" size={16} />
        </button>
      )}
      {!inviteUrl && showPlaceholder && (
        <span className="invite-placeholder">
          Development preview · invite URL not configured
        </span>
      )}
    </div>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand${compact ? " brand-compact" : ""}`} href="#home" aria-label="JARVIS home">
      <Image className="brand-logo" src={jarvisLogo} alt="" />
      <span className="brand-wordmark">
        <span className="brand-name">J.A.R.V.I.S.</span>
        {!compact && <span className="brand-descriptor">INTELLIGENCE, UNIFIED</span>}
      </span>
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function HeroConsole() {
  return (
    <div className="hero-visual" role="img" aria-label="Illustration of the JARVIS command interface">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-spark spark-one" />
      <div className="visual-spark spark-two" />
      <div className="console-window">
        <div className="console-topbar">
          <div className="console-brand"><span className="mini-mark">J</span><span>J.A.R.V.I.S.</span></div>
          <span className="console-workspace"><CircleDot size={11} /> SYSTEM OVERVIEW</span>
          <div className="console-top-actions"><span /><span /><span /></div>
        </div>
        <div className="console-body">
          <aside className="console-sidebar" aria-hidden="true">
            <span className="sidebar-active"><PanelLeft size={15} /></span>
            <span><UsersRound size={15} /></span>
            <span><ShieldCheck size={15} /></span>
            <span><Workflow size={15} /></span>
            <span className="sidebar-spacer" />
            <span><Settings2 size={15} /></span>
          </aside>
          <div className="console-content">
            <div className="console-heading">
              <div><span className="console-kicker">YOUR SPACE / OVERVIEW</span><h3>Good evening, operator.</h3></div>
              <span className="console-date"><Activity size={12} /> SYSTEM READY</span>
            </div>
            <div className="console-status-row">
              <div className="console-status-card">
                <span className="status-label">CONNECTED SYSTEMS</span>
                <strong>One ecosystem<span className="status-spark">✳</span></strong>
                <span className="status-foot"><span className="online-dot" /> Unified by design</span>
              </div>
              <div className="console-status-card status-card-secondary">
                <span className="status-label">YOUR CONTROL LAYER</span>
                <strong>JARVIS Core</strong>
                <span className="status-foot">One bot. Built to evolve.</span>
              </div>
            </div>
            <div className="console-lower-row">
              <div className="console-panel system-panel">
                <div className="panel-title-row"><span>IN THIS ECOSYSTEM</span><ArrowUpRight size={13} /></div>
                <div className="system-list">
                  <span><ShieldCheck size={13} /> Security Center <i /></span>
                  <span><Server size={13} /> Server Manager <i /></span>
                  <span><Workflow size={13} /> Automation Engine <i /></span>
                </div>
              </div>
              <div className="console-panel signal-panel">
                <div className="panel-title-row"><span>DESIGNED TO CONNECT</span><Radio size={13} /></div>
                <div className="signal-rings"><span /><span /><span /><i /></div>
                <p>One system. Your server.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="console-bottomline"><span><span className="online-dot" /> INTERFACE CONCEPT</span><span>JARVIS OS <span className="bottom-divider">/</span> 01.0</span></div>
      </div>
      <div className="floating-label label-top"><span className="label-icon"><ScanLine size={14} /></span><span><b>ONE CORE</b><small>Connected by design</small></span><Check className="label-check" size={14} /></div>
      <div className="floating-label label-bottom"><span className="label-icon label-icon-cyan"><Orbit size={14} /></span><span><b>JARVIS OS</b><small>A system taking shape</small></span><ArrowDownRight className="label-check" size={14} /></div>
      <span className="visual-index">FIG. 01 <i /> THE COMMAND LAYER</span>
    </div>
  );
}

function OsMockup() {
  return (
    <div className="os-mockup" role="img" aria-label="JARVIS OS interface concept">
      <div className="os-sidebar">
        <span className="os-logo"><span className="mini-mark">J</span></span>
        <span className="os-sidebar-active"><PanelLeft size={16} /></span>
        <span><UsersRound size={16} /></span>
        <span><ShieldCheck size={16} /></span>
        <span><Workflow size={16} /></span>
        <span className="os-side-gap" />
        <span><Settings2 size={16} /></span>
      </div>
      <div className="os-main">
        <div className="os-topline"><span>JARVIS OS <span>/</span> WORKSPACE</span><span><span className="online-dot" /> PREVIEW CONCEPT</span></div>
        <div className="os-greeting"><div><p className="console-kicker">A UNIFIED OPERATING ENVIRONMENT</p><h3>Your server, at a glance.</h3><span>One place for the systems that make your community yours.</span></div><div className="os-greeting-icon"><Command size={20} /></div></div>
        <div className="os-module-grid">
          <div className="os-module os-module-wide"><span className="os-module-icon"><Cpu size={15} /></span><div><span>JARVIS CORE</span><strong>One intelligent system</strong></div><ArrowUpRight size={14} /></div>
          {systems.slice(0, 4).map(({ title, icon: Icon }, index) => (
            <div className="os-module" key={title}><span className={`os-module-icon module-tone-${index}`}><Icon size={15} /></span><div><span>APPLICATION 0{index + 1}</span><strong>{title}</strong></div><ArrowUpRight size={13} /></div>
          ))}
        </div>
        <div className="os-bottom-note"><span><Sparkles size={13} /> MODULAR BY NATURE</span><span>ONE APPLICATION · MANY POSSIBILITIES</span></div>
      </div>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <div className="architecture-visual" role="img" aria-label="Diagram showing JARVIS Core connected to five integrated systems">
      <div className="architecture-caption"><span>INTEGRATED SYSTEM MAP</span><span>ONE BOT <i /> ONE ECOSYSTEM</span></div>
      <div className="architecture-diagram">
        <svg className="architecture-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <line x1="500" y1="250" x2="500" y2="55" />
          <line x1="500" y1="250" x2="823" y2="145" />
          <line x1="500" y1="250" x2="823" y2="355" />
          <line x1="500" y1="250" x2="500" y2="445" />
          <line x1="500" y1="250" x2="177" y2="355" />
          <line x1="500" y1="250" x2="177" y2="145" />
          <circle cx="500" cy="55" r="3" /><circle cx="823" cy="145" r="3" /><circle cx="823" cy="355" r="3" />
          <circle cx="500" cy="445" r="3" /><circle cx="177" cy="355" r="3" /><circle cx="177" cy="145" r="3" />
        </svg>
        <div className="architecture-orbit" />
        <div className="architecture-core"><span className="core-glow" /><span className="core-emblem"><Bot size={23} /></span><span className="core-label">JARVIS CORE</span><small>ONE DISCORD APPLICATION</small></div>
        <div className="architecture-node node-top"><span><LockKeyhole size={15} /></span><b>Security Center</b><small>Protection & trust</small></div>
        <div className="architecture-node node-upper-right"><span><Server size={15} /></span><b>Server Manager</b><small>Spaces & settings</small></div>
        <div className="architecture-node node-lower-right"><span><UsersRound size={15} /></span><b>Community Manager</b><small>People & roles</small></div>
        <div className="architecture-node node-bottom"><span><Workflow size={15} /></span><b>Automation Engine</b><small>Workflows & logic</small></div>
        <div className="architecture-node node-lower-left"><span><Layers3 size={15} /></span><b>Application Manager</b><small>Modules & tools</small></div>
        <div className="architecture-node node-upper-left"><span><Fingerprint size={15} /></span><b>Permissions Layer</b><small>Server-specific control</small></div>
      </div>
      <div className="architecture-legend"><span><i className="legend-core" /> CENTRAL CORE</span><span><i className="legend-node" /> INTEGRATED SYSTEM</span><span><GitBranch size={13} /> MODULAR ARCHITECTURE</span></div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#features", label: "Features" },
    { href: "#about", label: "About" },
  ];
  const socialLinks = [
    { label: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X_URL },
    { label: "GitHub", href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB_URL },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <header className="site-header">
          <div className="header-inner">
            <Brand />
            <nav className="desktop-nav" aria-label="Main navigation">
              {navLinks.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
            </nav>
            <div className="header-cta"><InviteAction className="button button-small button-outline" showPlaceholder={false} /></div>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          <nav id="mobile-navigation" className={`mobile-nav${menuOpen ? " is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
            {navLinks.map(({ href, label }) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}
            <InviteAction className="button button-primary mobile-invite" />
          </nav>
        </header>

        <section className="hero-section" id="home">
          <div className="hero-grid-overlay" aria-hidden="true" />
          <div className="hero-container page-container">
            <div className="hero-copy">
              <motion.div className="hero-kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="kicker-line" /> THE NEXT EVOLUTION OF DISCORD
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
                More than a bot.<br />An entire <span>operating<br className="hero-mobile-break" /> system.</span>
              </motion.h1>
              <motion.p className="hero-description" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }}>
                Meet JARVIS — a unified operating system built inside Discord. Manage your servers, automate your community, and unlock a smarter way to control your digital environment.
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                <InviteAction className="button button-primary" />
                <a className="button button-text" href="#about">Discover JARVIS OS <ArrowDown size={16} /></a>
              </motion.div>
              <motion.div className="hero-footnote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.45 }}>
                <span className="footnote-icon"><Bot size={14} /></span>
                <span>ONE DISCORD APPLICATION</span><i /><span>ENDLESS POSSIBILITIES</span>
              </motion.div>
            </div>
            <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.97, x: 10 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}>
              <HeroConsole />
            </motion.div>
          </div>
          <div className="hero-bottom page-container"><span>01 <i /> A NEW WAY TO THINK ABOUT YOUR SERVER</span><a href="#introduction">SCROLL TO EXPLORE <ChevronDown size={13} /></a></div>
        </section>

        <section className="intro-section section-space" id="introduction">
          <div className="page-container intro-layout">
            <Reveal className="intro-main">
              <p className="eyebrow"><span className="eyebrow-dot" /> AN ECOSYSTEM, REIMAGINED</p>
              <h2>One system.<br /><span>Endless possibilities.</span></h2>
              <p className="intro-description">JARVIS brings a connected ecosystem of applications and tools into one Discord app. One core. One place to manage it all. A modular foundation designed to adapt to every server.</p>
            </Reveal>
            <Reveal className="intro-aside" delay={0.12}>
              <div className="intro-aside-heading"><span>THE JARVIS PRINCIPLE</span><ArrowUpRight size={15} /></div>
              <p>Not a collection of bots.<br /><strong>A system that works as one.</strong></p>
              <div className="principle-list">
                <span><i><Check size={12} /></i> One bot. One ecosystem.</span>
                <span><i><Check size={12} /></i> Centralized by design.</span>
                <span><i><Check size={12} /></i> Configured for your server.</span>
              </div>
            </Reveal>
          </div>
          <div className="page-container intro-strip-wrap"><div className="intro-strip"><span><b>01</b> ONE BOT</span><i /><span><b>02</b> MODULAR ARCHITECTURE</span><i /><span><b>03</b> SERVER-SPECIFIC CONFIGURATION</span><i /><span><b>04</b> ONE CONNECTED ECOSYSTEM</span></div></div>
        </section>

        <section className="features-section section-space" id="features">
          <div className="page-container">
            <Reveal><SectionHeading eyebrow="THE BUILDING BLOCKS" title="Everything your server needs. One intelligent system." description="Purposeful systems, designed to work together. JARVIS is built around the tools and possibilities a thriving Discord community deserves." /></Reveal>
            <div className="features-grid">
              {features.map(({ number, title, description, icon: Icon, tag }, index) => (
                <Reveal key={number} delay={(index % 3) * 0.07}>
                  <article className="feature-card">
                    <div className="feature-card-top"><span className="feature-icon"><Icon size={18} strokeWidth={1.7} /></span><span className="feature-number">{number}</span></div>
                    <p className="feature-tag">{tag}</p>
                    <h3>{title}</h3>
                    <p className="feature-description">{description}</p>
                    <div className="feature-card-bottom"><span>PART OF JARVIS OS</span><ArrowUpRight size={14} /></div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="features-note"><span className="note-asterisk">✳</span><p>JARVIS OS is a vision in progress. Features and capabilities may evolve as the ecosystem takes shape.</p></div>
          </div>
        </section>

        <section className="os-section section-space" id="about">
          <div className="page-container">
            <div className="os-intro-layout">
              <Reveal><SectionHeading eyebrow="THE BIGGER PICTURE" title="Welcome to JARVIS OS." description="The vision: transform Discord from a place to chat into a complete operating environment for your community. One intelligent core, with modular applications and control built around your server." /></Reveal>
              <Reveal className="os-vision-note" delay={0.12}><span className="vision-note-icon"><Orbit size={17} /></span><span className="vision-note-label">THE JARVIS OS VISION</span><p>Everything connected.<br /><strong>Nothing in the way.</strong></p><span className="vision-note-foot">A NEW LAYER FOR YOUR DIGITAL SPACE</span></Reveal>
            </div>
            <Reveal className="os-visual-wrap" delay={0.1}><OsMockup /></Reveal>
            <div className="os-capabilities">
              <span><i><PanelLeft size={14} /></i> Interactive control panels</span>
              <span><i><Layers3 size={14} /></i> Modular applications</span>
              <span><i><LockKeyhole size={14} /></i> Centralized permissions</span>
              <span><i><Zap size={14} /></i> Intelligent automation</span>
              <span><i><GitBranch size={14} /></i> Unified architecture</span>
            </div>
            <p className="os-concept-caption"><span><Sparkles size={13} /> CONCEPT INTERFACE</span> The visual above illustrates the JARVIS OS vision; it is not a live product dashboard.</p>
          </div>
        </section>

        <section className="architecture-section section-space" id="architecture">
          <div className="page-container">
            <Reveal><SectionHeading eyebrow="ONE APPLICATION. MANY SYSTEMS." title="One application. One ecosystem." description="Every module connects back to a single JARVIS Core. A unified architecture for the tools that help bring a Discord community together." align="center" /></Reveal>
            <Reveal className="architecture-wrap" delay={0.1}><ArchitectureDiagram /></Reveal>
            <Reveal className="architecture-footnote"><span className="footnote-rule" /><p>ONE INVITE. ONE BOT. A FOUNDATION DESIGNED TO GROW.</p><span className="footnote-rule" /></Reveal>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="cta-grid-overlay" aria-hidden="true" />
          <div className="page-container final-cta-inner">
            <Reveal className="cta-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> YOUR COMMUNITY, CONNECTED</p>
              <h2>Your server.<br /><span>Your system.</span><br />Your JARVIS.</h2>
              <p>Take control of your Discord server with a smarter, unified platform.</p>
              <InviteAction className="button button-primary button-large" />
            </Reveal>
            <Reveal className="cta-emblem" delay={0.15}>
              <div className="emblem-ring ring-outer" /><div className="emblem-ring ring-middle" /><div className="emblem-ring ring-inner" />
              <div className="emblem-core"><span className="emblem-glyph">J</span><span className="emblem-core-dot" /></div>
              <span className="emblem-orbit-dot dot-a" /><span className="emblem-orbit-dot dot-b" /><span className="emblem-orbit-dot dot-c" />
              <div className="emblem-caption"><span><AudioLines size={14} /> SYSTEMS, IN SYNC</span><i /> J.A.R.V.I.S.</div>
            </Reveal>
          </div>
          <div className="cta-edge page-container"><span>J.A.R.V.I.S. <i /> JUST A RATHER VERY INTELLIGENT SYSTEM</span><span>ONE APP. INFINITE POTENTIAL.</span></div>
        </section>

        <footer className="site-footer">
          <div className="page-container footer-main">
            <div className="footer-brand-block"><Brand compact /><p>A unified Discord ecosystem.<br />One system, designed to evolve.</p></div>
            <div className="footer-right">
              <div className="footer-nav"><span className="footer-label">EXPLORE</span><a href="#home">Home</a><a href="#features">Features</a><a href="#about">About JARVIS OS</a></div>
              <div className="footer-nav"><span className="footer-label">CONNECT</span>{supportUrl ? <a href={supportUrl} target="_blank" rel="noreferrer">Support server <ArrowUpRight size={12} /></a> : <span className="footer-unavailable">Support link not configured</span>}{socialLinks.map(({ label, href }) => <a href={href} key={label} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={12} /></a>)}</div>
            </div>
          </div>
          <div className="page-container footer-bottom"><span>© {new Date().getFullYear()} J.A.R.V.I.S. ALL SYSTEMS, ONE VISION.</span><a href="#home">BACK TO TOP <ArrowUpRight size={12} /></a></div>
        </footer>
      </main>
    </MotionConfig>
  );
}