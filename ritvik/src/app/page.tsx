"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import {
  MapPin, Mail, ExternalLink, Linkedin,
  ChevronDown, ChevronUp,
  Sparkles, Trophy, Medal, Users, Package,
  Smartphone, MonitorSmartphone, Server, Terminal, KeyRound,
  Watch, Disc3, Palette, HeartHandshake, ArrowUpRight, UtensilsCrossed,
  Bot, Hammer, Footprints, Goal, Dumbbell, Music2, Music4,
  Github, Menu, X, Store, Award, SquareKanban, Download, Gamepad2, Instagram,
} from 'lucide-react'
import { FaApple } from 'react-icons/fa'
import { C } from '@/lib/palette'
import {
  Reveal, CountUp,
  LogTriageDemo, EyeGazeDemo, ProvisionRaceDemo, PrinterDemo,
  HealthLoopDemo, PoseDanceDemo, ViolinDemo, IronmanTracker,
} from '@/components/demos'
import { GitHubContributions } from '@/components/github-contributions'

// ─── Nav sections ─────────────────────────────────────────────────────────────
const NAV = [
  { label: 'Work',        href: '#work' },
  { label: 'FasterFoods', href: '#fasterfoods' },
  { label: 'Projects',    href: '#projects' },
  { label: 'Sport',       href: '#sport' },
  { label: 'Beyond',      href: '#beyond' },
  { label: 'Skills',      href: '#skills' },
  { label: 'Education',   href: '#education' },
  { label: 'Contact',     href: '#contact' },
]

// ─── Shared bits ──────────────────────────────────────────────────────────────

function Chip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border"
      style={{ borderColor: C.sep, color: C.label2 }}>
      {label}
    </span>
  )
}

function LiveDot({ text = 'Current' }: { text?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
      style={{ background: C.forest, color: '#fff' }}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
      </span>
      {text}
    </span>
  )
}

function SectionLabel({ index, eyebrow, heading, sub }: {
  index: string; eyebrow: string; heading: string; sub?: string
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-[11px] font-bold px-2 py-1 rounded border"
          style={{ color: C.forest, borderColor: C.forest }}>{index}</span>
        <p className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: C.forest }}>{eyebrow}</p>
      </div>
      <h2 className="font-display font-extrabold leading-[0.95] tracking-tight"
        style={{ color: C.ink, fontSize: 'clamp(2.1rem, 5.6vw, 3.75rem)' }}>
        {heading}
      </h2>
      {sub && <p className="text-sm sm:text-base mt-4 max-w-xl leading-relaxed" style={{ color: C.label2 }}>{sub}</p>}
    </Reveal>
  )
}

function LogoTile({ text, logo }: { text: string; logo?: string }) {
  if (logo) {
    return (
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 p-2"
        style={{ background: '#fff', border: `1.5px solid ${C.sep}` }}>
        <Image src={logo} alt={text} width={40} height={40}
          className="w-full h-full object-contain" />
      </div>
    )
  }
  return (
    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
      style={{ background: C.forest, color: '#fff' }}>
      {text}
    </div>
  )
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl card-flat ${className}`}
      style={{ border: `1.5px solid ${C.sep}` }}>
      {children}
    </div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-colors duration-200"
      style={{
        background: solid ? 'rgba(244,243,238,0.96)' : 'transparent',
        borderBottom: solid ? `1.5px solid ${C.sep}` : '1.5px solid transparent',
        backdropFilter: solid ? 'blur(8px)' : undefined,
      }}>
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-6 px-5 sm:px-8 py-4">
        <a href="#" className="font-display font-extrabold text-sm tracking-tight flex-shrink-0" style={{ color: C.ink }}
          onClick={() => setMenuOpen(false)}>
          RITVIK JOSHI
        </a>
        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-5 whitespace-nowrap">
          {NAV.map(item => (
            <a key={item.label} href={item.href}
              className="text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-100"
              style={{ color: C.label2, opacity: 0.85 }}>
              {item.label}
            </a>
          ))}
        </div>
        {/* Mobile toggle */}
        <button type="button" className="lg:hidden -mr-2 p-2 rounded-lg"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu"
          onClick={() => setMenuOpen(o => !o)} style={{ color: C.ink }}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden px-5 sm:px-8 pb-5">
          <div className="grid grid-cols-2 gap-2">
            {NAV.map(item => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest"
                style={{ color: C.ink, background: C.surface, border: `1.5px solid ${C.sep}` }}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

// ─── Hello Effect ─────────────────────────────────────────────────────────────

const HELLOS = ['Hello.', 'Hola.', 'Bonjour.', 'नमस्ते।', 'Ciao.', 'こんにちは。', 'Hello.']

function HelloEffect() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)
  const isDone = idx === HELLOS.length - 1

  useEffect(() => {
    if (isDone) return
    const delay = idx === 0 ? 2200 : 380
    const t = setTimeout(() => setVisible(false), delay)
    return () => clearTimeout(t)
  }, [idx, isDone])

  useEffect(() => {
    if (!visible && !isDone) {
      const t = setTimeout(() => { setIdx(i => i + 1); setVisible(true) }, 160)
      return () => clearTimeout(t)
    }
  }, [visible, isDone])

  return (
    <div className="mb-3 select-none" style={{ lineHeight: 1 }}>
      <span key={idx} className={idx === 0 ? 'hello-animate' : ''}
        style={{
          display: 'inline-block',
          fontFamily: 'var(--font-marvin)',
          fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
          color: C.forest,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(-8px)',
          transition: idx > 0 ? 'opacity 0.14s ease, transform 0.14s ease' : undefined,
        }}>
        {HELLOS[idx]}
      </span>
    </div>
  )
}

// ─── Rotating identity ────────────────────────────────────────────────────────

const IDENTITIES = [
  'I build AI systems.',
  'I build agent platforms at scale.',
  'I run ultramarathons.',
  'I ship full-stack products.',
  'I play the violin.',
]

function RotatingIdentity() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => { setIdx(i => (i + 1) % IDENTITIES.length); setVisible(true) }, 260)
    }, 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <p className="font-display text-xl sm:text-2xl font-extrabold h-8 mb-6"
      style={{
        color: C.forest,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(6px)',
        transition: 'opacity 0.25s ease, transform 0.25s ease',
      }}>
      {IDENTITIES[idx]}
    </p>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="flex flex-col justify-center px-5 sm:px-8 pt-32 pb-24 min-h-screen relative">
      {/* Phone: photo, text, then the GitHub card under the buttons.
          Desktop: text on the left, photo with the card beneath it on the right. */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center gap-y-12 lg:gap-x-16 lg:gap-y-5">
        <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:row-span-2 min-w-0">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-8"
            style={{ color: C.label3 }}>
            <MapPin size={13} style={{ color: C.forest }} />
            London, UK &nbsp;·&nbsp; AI &amp; Full-Stack Engineer
          </span>

          <HelloEffect />

          <h1 className="font-marvin leading-[0.92] tracking-tight mb-6"
            style={{ color: C.ink, fontSize: 'clamp(3.25rem, 11vw, 8.5rem)' }}>
            RITVIK<br />JOSHI
          </h1>

          <RotatingIdentity />

          <p className="text-base sm:text-lg max-w-xl leading-relaxed mb-9" style={{ color: C.label2 }}>
            Tinkering with technology since I was 12. Now I build and scale AI systems for global aviation at{' '}
            <span className="font-bold" style={{ color: C.ink }}>SITA</span>, where I architect, with a 5-person team, the agentic
            platforms ~2,000 developers use and own AI across the Passenger portfolio. After hours, I build{' '}
            <a data-goatcounter-click="fasterfoods-hero-text" href="https://fasterfoods.co.uk" target="_blank" rel="noopener noreferrer"
              className="font-bold hover:underline" style={{ color: C.forest }}>FasterFoods</a>. I love collaborating, big ideas, and shipping products that matter — scroll down and you can{' '}
            <span className="font-bold" style={{ color: C.ink }}>play with little working demos</span>{' '}
            of almost everything I&apos;ve built.
          </p>

          <div className="flex flex-wrap gap-3">
            <a data-goatcounter-click="linkedin-hero" href="https://linkedin.com/in/ritvik-joshi-327508ba" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a data-goatcounter-click="github-hero" href="https://github.com/RitvikJoshi97" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github size={15} /> GitHub
            </a>
            <a data-goatcounter-click="fasterfoods-hero" href="https://fasterfoods.co.uk" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <UtensilsCrossed size={15} /> FasterFoods
            </a>
            <a data-goatcounter-click="email-hero" href="mailto:ritvikjoshi97@gmail.com" className="btn btn-ghost">
              <Mail size={15} /> Email
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-1 lg:self-end justify-self-center"
          style={{ width: 'clamp(16rem, 30vw, 26rem)' }}>
          <div className="relative w-full rounded-full overflow-hidden" style={{ aspectRatio: '1 / 1' }}>
            <Image
              src="/Rectangle.png"
              alt="Ritvik Joshi"
              fill
              sizes="(min-width: 1024px) 26rem, 16rem"
              className="object-cover"
              style={{ objectPosition: '50% 20%' }}
              priority
            />
          </div>
        </div>

        <div className="order-3 lg:order-none lg:col-start-2 lg:row-start-2 lg:self-start w-full max-w-md lg:max-w-none lg:w-[clamp(16rem,30vw,26rem)]">
          <GitHubContributions />
        </div>
      </div>

      <div className="absolute bottom-8 left-5 sm:left-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
        style={{ color: C.label3 }}>
        <span className="float inline-block">↓</span> Scroll
      </div>
    </section>
  )
}

// ─── Stats strip ──────────────────────────────────────────────────────────────

const STATS: { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }[] = [
  { value: 2000, prefix: '~', label: 'developers using the AI agent platform I architected' },
  { value: 3,    prefix: '~', suffix: 'M', label: 'airport devices where my AI agents find and fix failures on their own' },
  { value: 9,    suffix: '×', label: 'faster: agents I set up built an airport management system in ~2 months instead of ~1.5 years' },
  { value: 8,    label: 'product teams I lead AI work for' },
]

function StatsStrip() {
  return (
    <section className="px-5 sm:px-8 py-10" style={{ borderTop: `1.5px solid ${C.sep}`, borderBottom: `1.5px solid ${C.sep}` }}>
      <p className="max-w-6xl mx-auto text-xs font-bold tracking-[0.2em] uppercase mb-6" style={{ color: C.forest }}>At SITA</p>
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-8">
        {STATS.map((s, i) => (
          // 2 columns on phones, 4 on desktop: the third stat starts a new row on phones,
          // so it gets no divider (and no left padding) until the row is 4 wide.
          <Reveal key={s.label} delay={i * 90}
            className={`px-4 sm:px-6 ${i === 0 ? 'pl-0 sm:pl-0' : ''} ${i === 2 ? 'pl-0 sm:pl-0 lg:pl-6 lg:border-l-[1.5px]' : ''} ${i % 2 === 1 ? 'border-l-[1.5px]' : ''}`}
            style={{ borderColor: C.sep }}>
            <p className="font-display font-black mb-1" style={{ color: C.forest, fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}>
              <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
            </p>
            <p className="text-xs sm:text-sm leading-snug" style={{ color: C.label2 }}>{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ─── Work ─────────────────────────────────────────────────────────────────────

type Role = {
  title: string
  subtitle?: string
  period: string
  /** bullets shown before "Show more" (default 2) */
  preview?: number
  highlight?: string
  responsibilities: string[]
  skills: string[]
}

type Experience = {
  company: string
  monogram: string
  logo?: string
  linkedIn?: string
  location: string
  isCurrent?: boolean
  roles: Role[]
  demo?: React.ReactNode
  demoHook?: string
}

const experiences: Experience[] = [
  {
    company: 'SITA',
    monogram: 'SA',
    logo: '/logos/sita.svg',
    linkedIn: 'https://www.linkedin.com/company/sita/',
    location: 'London, United Kingdom',
    isCurrent: true,
    demo: <LogTriageDemo />,
    demoHook: 'See the AI triage in action',
    roles: [
      {
        title: 'Software Engineer, Agentic Team',
        subtitle: 'Internal title: AI Transverse Tech Owner, Passenger Portfolio',
        period: "Sept '26 – Present",
        highlight: 'Architect & primary builder · Log Triaging System, Agentic Toolkit, autonomous SDLC harness',
        responsibilities: [
          'Log Triaging System: autonomous incident remediation for L3 support. It relays logs from airport environments, works out what failed, writes a fix and opens a PR. Live across ~3M devices at ~90% of SITA-served airports, cutting resolution time from weeks to minutes. 1,000s of PRs opened, all checked adversarially by other agents and then reviewed by humans.',
          'Agentic Toolkit: a company-wide system for creating, distributing and monitoring AI agents and fully autonomous workflows, used by ~2,000 active SITA developers. I set up 40+ core and add-on agents, distributed via Microsoft\'s open-source APM, running in sandboxed VS Code devContainers and in the cloud. Every release is evaluated before it ships.',
          'Autonomous software-delivery (SDLC) harness on GitHub Copilot\'s agent harness, running up to 1,000s of parallel agents, each in its own secured container sandbox on self-managed Azure runtimes, with human-in-the-loop clarification and release gates. It has built 4 end-to-end products (2 modernisations, 2 greenfield), including a production Airport Management System delivered in ~2 months instead of ~1.5 years.',
          'AI and agentic owner for the whole Passenger portfolio (8 large product teams): I create the architectures, support implementations and drive alignment, and advise on agentic strategy, roadmap and AI resourcing (token budgets, cloud capacity).',
          'Architect and primary builder in a 5-person peer team of senior domain specialists.',
        ],
        skills: ['Agentic AI', 'Multi-agent Orchestration', 'GitHub Copilot Harness', 'Claude Code', 'APM', 'Azure', 'TypeScript', 'Python', 'Go', 'Containers', 'AI Strategy & Governance', 'Technical Roadmapping'],
      },
      {
        title: 'Associate Software Engineer, Passenger Portfolio',
        period: "Aug '23 – Sept '26",
        highlight: '🏆 2025 CSKO Euro Geo Award — Best Transformation & Innovation Deal',
        responsibilities: [
          'Built the natural-language rule engine (Angular, .NET) for SITA\'s white-label airline agent app (check-in, boarding, baggage). The app won the 2025 CSKO Euro Geo Award for Best Transformation & Innovation Deal.',
          'Sole developer of a VS Code extension that parses millions of lines of logs and code in seconds. It became the standard tool for, and automated the manual log triage of, a 100-person L2 support function.',
          'Built an AI log-analysis system (React front end, custom-trained model, agentic RAG with LangChain, Ollama and Pydantic) that cut triage from 2 weeks to minutes for L2 support. It became the foundation for the production Log Triaging System.',
          'Portfolio AI SPOC: internal AI consultant to 8 teams across Europe & Asia. 10+ training courses in a year, ideation workshops and hands-on PoCs, plus company-wide AI governance: tool evaluations, risk assessments and GenAI guidance for upper management.',
          'Shipped a white-label cruise baggage-handling and bag-tag printing app (React) with custom CI/CD over distributed Kubernetes clusters.',
          'Led UI/UX and front end (Figma, Angular) for a product re-certification portal with user, admin and superuser interfaces, and managed its deployment.',
          'Earlier: resolved mid/high-severity production issues for SmartPath and BagDrop (hardware drivers, core APIs, system profiles in C#, JS and Java).',
        ],
        skills: ['React', 'Angular', '.NET', 'Python', 'Node.js', 'LangChain', 'Ollama', 'Pydantic', 'VS Code Extensions', 'Kubernetes', 'CI/CD', 'Figma', 'AI Governance'],
      },
      {
        title: 'Graduate Software Engineer',
        period: "Sept '22 – Aug '23",
        responsibilities: [
          'Designed and built a full-stack product-component repository holding SBOM information for SITA products, enabling post-deployment risk minimisation. C# API, SQL database, React front end with Azure AD auth, fully documented.',
        ],
        skills: ['C#', 'React', 'SQL', 'Azure AD'],
      },
    ],
  },
  {
    company: 'Blueskeye AI',
    monogram: 'B',
    logo: '/logos/blueskeye.png',
    linkedIn: 'https://www.linkedin.com/company/blueskeye-ai/',
    location: 'Nottingham, United Kingdom',
    demo: <EyeGazeDemo />,
    demoHook: 'Watch gaze tracking catch a drowsy driver',
    roles: [
      {
        title: 'Machine Learning Engineering Intern',
        period: "May '22 – Aug '22",
        responsibilities: [
          'Developed a deep learning model to predict eye gaze from infrared cameras for automotive safety — TensorFlow, OpenCV, WandB.',
          'Built the visual data collection and storage pipeline in Python.',
        ],
        skills: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning', 'WandB'],
      },
    ],
  },
  {
    company: 'Wipro Limited (R&D)',
    monogram: 'W',
    logo: '/logos/wipro.svg',
    linkedIn: 'https://www.linkedin.com/company/wipro/',
    location: 'Bangalore, India',
    demo: <ProvisionRaceDemo />,
    demoHook: 'Race my automation against the ticket queue',
    roles: [
      {
        title: 'Project Engineer, Chief Technology Office',
        period: "Sept '20 – Aug '21",
        responsibilities: [
          'Built a Node.js application that acquires and sets up AWS environments — cutting setup time by 99%, from 2 days to 10 minutes.',
          'Built a full-stack blockchain banking application with Angular, Node.js, and Hyperledger Fabric.',
          'Also worked with AWS APIs (Boto), Ansible, MongoDB, Docker and Kubernetes.',
        ],
        skills: ['Node.js', 'AWS', 'Boto', 'Angular', 'Hyperledger Fabric', 'MongoDB', 'Ansible', 'Docker', 'Kubernetes'],
      },
    ],
  },
  {
    company: 'Fracktal Works',
    monogram: 'F',
    logo: '/logos/fracktal.png',
    linkedIn: 'https://www.linkedin.com/company/fracktal/',
    location: 'Bangalore, India',
    demo: <PrinterDemo />,
    demoHook: 'Print a vase, layer by layer',
    roles: [
      {
        title: 'Summer Intern, R&D',
        period: "May '19 – July '19",
        responsibilities: [
          'Built a Flutter iOS/Android app to connect to and control 3D printers.',
          'Wrote a Python tool that slices STL models too big for a printer\'s build plate into printable parts, cutting each seam as a dovetail joint so the pieces lock back together into one strong, full-size print.',
        ],
        skills: ['Flutter', 'Dart', 'Python', 'STL / 3D geometry'],
      },
    ],
  },
]

function RoleBlock({ role, first }: { role: Role; first: boolean }) {
  const [open, setOpen] = useState(false)
  const preview = role.preview ?? 2
  const hidden = role.responsibilities.length - preview
  const collapsible = hidden > 0
  const bullets = open || !collapsible ? role.responsibilities : role.responsibilities.slice(0, preview)

  return (
    <div className={first ? '' : 'pt-5'} style={first ? {} : { borderTop: `1px solid ${C.sep}` }}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <p className="text-sm font-bold" style={{ color: C.label }}>{role.title}</p>
          {role.subtitle && <p className="text-xs mt-0.5" style={{ color: C.label3 }}>{role.subtitle}</p>}
        </div>
        <span className="text-xs font-mono flex-shrink-0" style={{ color: C.label3 }}>{role.period}</span>
      </div>

      {role.highlight && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold mb-3"
          style={{ background: '#FFFBEB', border: '1px solid rgba(217,119,6,0.2)', color: '#B45309' }}>
          {role.highlight}
        </div>
      )}

      <ul className="space-y-2 mb-3">
        {bullets.map((r, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: C.label2 }}>
            <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: C.forestMid }} />
            {r}
          </li>
        ))}
      </ul>

      {(open || !collapsible) && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {role.skills.map(s => <Chip key={s} label={s} />)}
        </div>
      )}

      {collapsible && (
        <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open}
          className="flex items-center gap-1 text-xs font-bold transition-opacity hover:opacity-70"
          style={{ color: C.forest }}>
          {open
            ? <><ChevronUp size={14} /> Show less</>
            : <><ChevronDown size={14} /> Show more ({hidden} more + stack)</>}
        </button>
      )}
    </div>
  )
}

function ExpCard({ exp, delay }: { exp: Experience; delay: number }) {
  const [demoOpen, setDemoOpen] = useState(false)

  return (
    <Reveal delay={delay}>
      <Card className="overflow-hidden">
        <div className="p-6">
          <div className="flex items-start gap-4 mb-5">
            <LogoTile text={exp.monogram} logo={exp.logo} />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>{exp.company}</h3>
                {exp.isCurrent && <LiveDot />}
                {exp.linkedIn && (
                  <a href={exp.linkedIn} target="_blank" rel="noopener noreferrer"
                    className="transition-colors hover:opacity-60" style={{ color: C.label3 }}>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
              <p className="text-sm" style={{ color: C.label3 }}>{exp.location}</p>
            </div>
          </div>

          <div className="space-y-5">
            {exp.roles.map((role, ri) => <RoleBlock key={role.title} role={role} first={ri === 0} />)}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-5">
            {exp.demo && (
              <button data-goatcounter-click={`demo-${exp.monogram.toLowerCase()}`} onClick={() => setDemoOpen(!demoOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all hover:opacity-85"
                style={{ background: demoOpen ? C.forest : C.forestBg, color: demoOpen ? '#fff' : C.forest }}>
                <Sparkles size={12} />
                {demoOpen ? 'Hide demo' : exp.demoHook}
              </button>
            )}
          </div>
        </div>

        {exp.demo && demoOpen && (
          <div className="px-6 pb-6 demo-enter">{exp.demo}</div>
        )}
      </Card>
    </Reveal>
  )
}

function WorkSection() {
  return (
    <section id="work" className="py-20 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionLabel index="01" eyebrow="Career" heading="Work"
          sub="Every job below has a tiny interactive demo — a toy version of the real thing I built. Press the green buttons." />
        <div className="space-y-4">
          {experiences.map((exp, i) => <ExpCard key={exp.company} exp={exp} delay={i * 60} />)}
        </div>
      </div>
    </section>
  )
}

// ─── FasterFoods ──────────────────────────────────────────────────────────────

const FF_STACK = [
  { Icon: Smartphone,        name: 'iOS & Android apps', note: 'Apple Health & Google Fit sync' },
  { Icon: MonitorSmartphone, name: 'Web + React apps',   note: 'logging, dashboards' },
  { Icon: Server,            name: 'Go backend',         note: '+ supporting services' },
  { Icon: Terminal,          name: 'Python & Go libs',   note: 'for building rec models' },
  { Icon: KeyRound,          name: 'Dev portal',         note: 'web + API, token-scoped data' },
  { Icon: Package,           name: 'PyPI',               note: 'fasterfoodsstack' },
]

function FasterFoodsSection() {
  return (
    <section id="fasterfoods" className="py-20 px-5 sm:px-8" style={{ background: C.forest }}>
      <div className="max-w-4xl mx-auto">
        <Reveal className="mb-10 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[11px] font-bold px-2 py-1 rounded border border-white/40 text-white">02</span>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/70">Pet project · months in the making</p>
          </div>
          <h2 className="font-display font-extrabold leading-[0.95] tracking-tight text-white flex items-center gap-3"
            style={{ fontSize: 'clamp(2.1rem, 5.6vw, 3.75rem)' }}>
            <UtensilsCrossed size="0.75em" strokeWidth={2} />
            FasterFoods
          </h2>
          <p className="text-sm sm:text-base mt-4 max-w-xl leading-relaxed text-white/75">
            A complete personal health & fitness platform, built on one idea: your health starts from what you buy, what&apos;s in your kitchen, what you actually ate, how you trained with that energy — and how you recovered.
          </p>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-3 mb-7">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: C.forestBg, color: C.forest }}>
                  <UtensilsCrossed size={26} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-[200px]">
                  <h3 className="font-display text-xl font-extrabold" style={{ color: C.label }}>The Health Loop</h3>
                  <p className="text-sm font-bold" style={{ color: C.forest }}>
                    In beta with 30+ users · iOS, Android & web
                  </p>
                </div>
                <a data-goatcounter-click="fasterfoods-site" href="https://fasterfoods.co.uk" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <UtensilsCrossed size={13} /> fasterfoods.co.uk <ExternalLink size={11} />
                </a>
              </div>

              <HealthLoopDemo />

              <div className="mt-8 pt-7" style={{ borderTop: `1px solid ${C.sep}` }}>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-4" style={{ color: C.label3 }}>
                  One platform, many moving parts
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {FF_STACK.map(({ Icon, name, note }) => (
                    <div key={name} className="flex items-center gap-3 rounded-2xl p-3"
                      style={{ background: C.surface2 }}>
                      <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: '#fff', color: C.forestMid, border: `1px solid ${C.sep}` }}>
                        <Icon size={16} strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate" style={{ color: C.label }}>{name}</p>
                        <p className="text-[11px] truncate" style={{ color: C.label2 }}>{note}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 mt-5 text-sm leading-relaxed" style={{ color: C.label2 }}>
                  <p>
                    AI shopping lists, receipt OCR into pantry tracking, food logging (database, barcode or AI estimate),
                    family meal-splitting, workout logging, custom health metrics, an AI gameplan chat built by a
                    multi-agent research pipeline, and a recommendation engine.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {['Go', 'Python', 'React', 'Node.js', 'Swift', 'PostgreSQL', 'Docker', 'NGINX', 'Recommendation models', 'Multi-agent AI', 'OCR', 'Barcode scanning', 'Apple Health', 'Google Fit'].map(t =>
                    <Chip key={t} label={t} />)}
                </div>
                <a data-goatcounter-click="fasterfoods-pypi" href="https://pypi.org/project/fasterfoodsstack/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-5 text-xs font-bold hover:opacity-70 transition-opacity"
                  style={{ color: C.forest }}>
                  <Package size={13} /> pip install fasterfoodsstack <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="bg-white rounded-2xl overflow-hidden mt-4">
            <div className="p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: C.forestBg, color: C.forest }}>
                  <Store size={26} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-[200px]">
                  <h3 className="font-display text-xl font-extrabold" style={{ color: C.label }}>FasterFoods for Restaurants</h3>
                </div>
                <a data-goatcounter-click="fasterfoods-restaurants" href="https://restaurant.fasterfoods.co.uk/welcome" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Store size={13} /> restaurant.fasterfoods.co.uk <ExternalLink size={11} />
                </a>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: C.label2 }}>
                A restaurant back office: menu, card ordering paid straight into the owner&apos;s own Stripe account,
                a kitchen board, recipe-driven allergen and nutrition labels, stock and shopping lists, sales figures,
                5 languages, and a read-only &ldquo;Ask your data&rdquo; AI that never sends customer PII to the AI provider.
                I set up a fully autonomous build pipeline on Hermes Agent, with full autonomy over token usage and
                spend, and it wrote the product.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['Hermes Agent', 'Autonomous agents', 'Stripe', 'Multilingual (5)', 'Privacy-preserving AI'].map(t =>
                  <Chip key={t} label={t} />)}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionLabel index="03" eyebrow="Shipped" heading="Projects" />
        <div className="grid lg:grid-cols-2 gap-4 items-start">
          {/* Dance Helper with live demo */}
          <Reveal>
            <Card className="p-6">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: C.forestBg, color: C.forestMid }}><Music4 size={22} /></div>
                <div>
                  <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Dance Helper</h3>
                  <p className="text-xs font-bold" style={{ color: C.forest }}>iOS · Live on the App Store · 5★</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: C.label2 }}>
                Native iPhone app for rhythm training and beat alignment, combining real-time audio
                signal processing with on-device computer vision, built in SwiftUI.
              </p>
              <PoseDanceDemo />
              <div className="flex flex-wrap gap-1.5 mt-4 mb-4">
                {['Swift', 'SwiftUI', 'Core Audio', 'DSP', 'Apple Vision', 'On-device CV'].map(t => <Chip key={t} label={t} />)}
              </div>
              <a data-goatcounter-click="dance-helper-appstore" href="https://apps.apple.com/gb/app/dance-helper/id6746422377" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
                style={{ color: C.forest }}>
                <FaApple size={13} /> App Store <ArrowUpRight size={11} />
              </a>
            </Card>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={80}>
              <Card className="p-6">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><Bot size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>MCP Client for SMEs</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>100+ users in production</p>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm leading-relaxed mb-4" style={{ color: C.label2 }}>
                  <li>MCP client with OpenAI-driven dynamic tool orchestration, real-time Socket.io, and automatic MongoDB server configuration.</li>
                  <li>RBAC with JWT & OAuth (Admin/User/Viewer), multi-transport (STDIO, HTTP, SSE) with failover and exponential-backoff reconnection.</li>
                  <li>Rate limiting, Zod validation, Helmet headers, Winston logging.</li>
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {['TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'OpenAI'].map(t => <Chip key={t} label={t} />)}
                </div>
              </Card>
            </Reveal>

            <Reveal delay={160}>
              <Card className="p-6">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><Hammer size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>The Maker Pile</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>Hardware itch, regularly scratched</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { Icon: Watch, text: 'Custom mechanical watches — assembled by hand' },
                    { Icon: Disc3, text: 'Modded iPod Classics — flash storage, new batteries, custom shells' },
                  ].map(({ Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-sm" style={{ color: C.label2 }}>
                      <span className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: C.surface2, color: C.forestMid }}>
                        <Icon size={15} />
                      </span>
                      {text}
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </div>

        {/* Open-source desktop apps: half-width cards */}
        <div className="grid md:grid-cols-2 gap-4 mt-4 items-stretch">
          <Reveal delay={80}>
            <Card className="overflow-hidden h-full flex flex-col">
              <div className="p-4 pb-0">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border" style={{ borderColor: C.surface2 }}>
                  <Image src="/projects/tinier-todo.jpg" alt="Tinier Todo Kanban board" fill sizes="(min-width: 1024px) 26rem, 100vw"
                    className="object-cover object-top" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><SquareKanban size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Tinier Todo</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>Open source · macOS, Windows, Linux</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: C.label2 }}>
                  A small, fast Kanban desktop app with drag and drop, fuzzy search, dark mode and voice input.
                  Its local MCP server lets AI assistants like Claude Code read and update the board.
                  GitHub Actions builds and releases it for all three platforms.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {['Go', 'Wails', 'React', 'TypeScript', 'MCP', 'GitHub Actions'].map(t => <Chip key={t} label={t} />)}
                </div>
                <div className="flex flex-wrap gap-4 mt-auto">
                  <a data-goatcounter-click="tinier-todo-source" href="https://github.com/RitvikJoshi97/Tinier-Todo" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
                    style={{ color: C.forest }}>
                    <Github size={13} /> Source <ArrowUpRight size={11} />
                  </a>
                  <a data-goatcounter-click="tinier-todo-download" href="https://github.com/RitvikJoshi97/Tinier-Todo/releases/latest" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
                    style={{ color: C.forest }}>
                    <Download size={13} /> Download <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </Card>
          </Reveal>
          <Reveal delay={160}>
            <Card className="overflow-hidden h-full flex flex-col">
              <div className="p-4 pb-0">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border" style={{ borderColor: C.surface2 }}>
                  <Image src="/projects/robbin-the-rich.jpg" alt="Robbin' The Rich gameplay" fill sizes="(min-width: 1024px) 26rem, 100vw"
                    className="object-cover object-top" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><Gamepad2 size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Robbin&apos; The Rich</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>Arcade game · macOS, Windows, Linux</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: C.label2 }}>
                  A side-scrolling arcade game: Robin Hood fires arrows at fleeing billionaires, grabs the money
                  they drop and dodges their lawsuits. Six levels, three difficulties and a leaderboard,
                  packaged into installers for all three platforms by GitHub Actions.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {['Python', 'pygame', 'PyInstaller', 'GitHub Actions'].map(t => <Chip key={t} label={t} />)}
                </div>
                <div className="flex flex-wrap gap-4 mt-auto">
                  <a data-goatcounter-click="robbin-source" href="https://github.com/RitvikJoshi97/robbin-the-rich" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
                    style={{ color: C.forest }}>
                    <Github size={13} /> Source <ArrowUpRight size={11} />
                  </a>
                  <a data-goatcounter-click="robbin-download" href="https://github.com/RitvikJoshi97/robbin-the-rich/releases/latest" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
                    style={{ color: C.forest }}>
                    <Download size={13} /> Download <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── Sport & Nutrition ────────────────────────────────────────────────────────

function SportSection() {
  return (
    <section id="sport" className="py-20 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionLabel index="04" eyebrow="Engine maintenance" heading="Sport & Nutrition"
          sub="The other half of the FasterFoods origin story. Six years of consistent training, and a calendar that always has a start line on it." />

        <div className="grid lg:grid-cols-2 gap-4">
          <Reveal>
            <Card className="p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><Footprints size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Long-distance running</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>National-level university athletics (India)</p>
                  </div>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed mb-6" style={{ color: C.label2 }}>
                <li className="flex gap-2.5">
                  <Medal size={15} className="flex-shrink-0 mt-0.5" style={{ color: C.forestMid }} />
                  Represented my university in national-level athletics (cross country, half marathons), 2016–2020; many marathons and ultramarathons since.
                </li>
                <li className="flex gap-2.5">
                  <Users size={15} className="flex-shrink-0 mt-0.5" style={{ color: C.forestMid }} />
                  <span>Web developer and organiser of the <span className="font-bold" style={{ color: C.label }}>Manipal Marathon</span> (2016–2019) — the other side of the start line.</span>
                </li>
              </ul>
              <div className="rounded-2xl p-4" style={{ background: C.surface2 }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background: C.forest, color: '#fff' }}>
                    <Medal size={12} /> Finished
                  </span>
                </div>
                <IronmanTracker />
              </div>
            </Card>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={80}>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><Goal size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Badminton & Football</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>Played semi-professionally · now in London</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: C.label2 }}>
                  Still playing every week in London. If you fancy a match — singles, doubles, or a
                  kickabout — I will absolutely take you up on it.
                </p>
                <a data-goatcounter-click="email-sport-session" href="mailto:ritvikjoshi97@gmail.com?subject=Let's%20play!" className="btn btn-primary">
                  <HeartHandshake size={14} /> Set up a session
                </a>
              </Card>
            </Reveal>

            <Reveal delay={160}>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: C.forestBg, color: C.forestMid }}><Dumbbell size={22} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Six years under the bar</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>Where FasterFoods came from</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: C.label2 }}>
                  A six-year gym routine taught me that the hard part of fitness isn&apos;t the workout —
                  it&apos;s tracking everything around it. That itch became{' '}
                  <a href="#fasterfoods" className="font-bold hover:underline" style={{ color: C.forest }}>FasterFoods</a>.
                </p>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Beyond the keyboard ──────────────────────────────────────────────────────

function BeyondSection() {
  return (
    <section id="beyond" className="py-20 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionLabel index="05" eyebrow="Off the clock" heading="Beyond the keyboard" />
        <div className="grid lg:grid-cols-2 gap-4 items-start">
          <Reveal>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: C.forestBg, color: C.forestMid }}><Music2 size={22} /></div>
                <div>
                  <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Violin</h3>
                  <p className="text-xs font-bold" style={{ color: C.forest }}>Playing since I was 16</p>
                </div>
              </div>
              <ViolinDemo />
            </Card>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={80}>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ background: C.forestBg }}><Palette size={22} style={{ color: C.forestMid }} /></div>
                  <div>
                    <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Art</h3>
                    <p className="text-xs font-bold" style={{ color: C.forest }}>Occasional, unhurried</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: C.label2 }}>
                  Sketches and the odd painting. Different muscle to engineering — same urge to make things.
                </p>
                <a data-goatcounter-click="instagram-art" href="https://www.instagram.com/art_by_rit.joshi/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold hover:opacity-70 transition-opacity"
                  style={{ color: C.forest }}>
                  <Instagram size={13} /> @art_by_rit.joshi <ArrowUpRight size={11} />
                </a>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Skills ───────────────────────────────────────────────────────────────────

const skillCategories = [
  { name: 'Agentic AI',     skills: ['Multi-agent orchestration', 'Autonomous SDLC harnesses', 'Human-in-the-loop gating', 'Agent distribution & monitoring', 'MCP clients & servers', 'GitHub Copilot harness', 'Claude Code', 'Hermes Agent', 'APM'] },
  { name: 'AI & ML',        skills: ['Agentic RAG', 'LangChain', 'Ollama', 'Pydantic', 'OpenAI API', 'Azure OpenAI', 'Azure AI Studio', 'TensorFlow', 'OpenCV', 'Computer vision', 'WandB', 'Recommendation models'] },
  { name: 'Languages',      skills: ['TypeScript', 'Python', 'Go', 'Swift', 'C#', 'JavaScript', 'Java', 'Dart', 'SQL'] },
  { name: 'Frontend',       skills: ['React', 'Angular', 'Next.js', 'SwiftUI', 'Flutter', 'Figma', 'Tailwind CSS'] },
  { name: 'Backend & APIs', skills: ['Node.js', 'Express', '.NET', 'Go services', 'REST APIs', 'Socket.io', 'Zod', 'Hyperledger Fabric'] },
  { name: 'Databases',      skills: ['PostgreSQL', 'MongoDB', 'SQL Server', 'Redis'] },
  { name: 'Cloud & DevOps', skills: ['Azure', 'AWS', 'Docker', 'Kubernetes (AKS)', 'VS Code devContainers', 'VS Code extensions', 'NGINX', 'Ansible', 'GitHub CI/CD', 'GitHub Actions'] },
  { name: 'AI Enablement',  skills: ['AI Strategy & Governance', 'Risk Assessment', 'Technical Roadmapping', 'Budget Optimization', 'Training & Workshops', 'Cross-team Alignment', 'Miro'] },
]

function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionLabel index="06" eyebrow="Expertise" heading="Skills" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 60}>
              <Card className="p-5 h-full">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: C.forest }}>
                  {cat.name}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map(s => <Chip key={s} label={s} />)}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Education ────────────────────────────────────────────────────────────────

function EducationSection() {
  return (
    <section id="education" className="py-20 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionLabel index="07" eyebrow="Academic" heading="Education" />
        <div className="space-y-4">
          <Reveal>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <LogoTile text="UoN" logo="/logos/nottingham.svg" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>University of Nottingham</h3>
                      <a href="https://www.nottingham.ac.uk/" target="_blank" rel="noopener noreferrer"
                        className="hover:opacity-60 transition-opacity" style={{ color: C.label3 }}>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                    <span className="font-mono text-xs flex-shrink-0" style={{ color: C.label3 }}>Sept &apos;21 – Sept &apos;22</span>
                  </div>
                  <p className="text-sm font-bold mb-1" style={{ color: C.label2 }}>
                    MSc in Computer Science with Artificial Intelligence
                  </p>
                  <p className="text-xs mb-3" style={{ color: C.label3 }}>Nottingham, UK · Merit</p>
                  <ul className="space-y-1.5 text-sm leading-relaxed" style={{ color: C.label2 }}>
                    <li className="flex gap-2.5">
                      <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: C.forestMid }} />
                      Machine Learning & Deep Learning, Advanced Algorithms & Data Structures, Data Modelling and Analysis
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: C.forestMid }} />
                      Dissertation: Eye Gaze Tracking Utilising an Infrared Multi-camera Setup — the gaze
                      demo up in the Blueskeye card is its spiritual toy version. 👀
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={80}>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <LogoTile text="MIT" logo="/logos/manipal.png" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-base font-extrabold" style={{ color: C.label }}>Manipal Institute of Technology</h3>
                      <a href="https://manipal.edu/mit.html" target="_blank" rel="noopener noreferrer"
                        className="hover:opacity-60 transition-opacity" style={{ color: C.label3 }}>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                    <span className="font-mono text-xs flex-shrink-0" style={{ color: C.label3 }}>Aug &apos;16 – July &apos;20</span>
                  </div>
                  <p className="text-sm font-bold mb-1" style={{ color: C.label2 }}>
                    BTech in Instrumentation and Control, minor in Data Science
                  </p>
                  <p className="text-xs mb-2" style={{ color: C.label3 }}>Manipal, India</p>
                  <ul className="space-y-1.5 text-sm leading-relaxed" style={{ color: C.label2 }}>
                    <li className="flex gap-2.5">
                      <Trophy size={14} className="flex-shrink-0 mt-0.5" style={{ color: C.forestMid }} />
                      Web developer and organiser of the Manipal Marathon (2016–2019).
                    </li>
                    <li className="flex gap-2.5">
                      <Users size={14} className="flex-shrink-0 mt-0.5" style={{ color: C.forestMid }} />
                      Category Head, App Development (Android) at the Revels symposium (2019); Category Head at TechTatva (2018).
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={160}>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: C.forestBg, color: C.forestMid }}>
                  <Award size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-base font-extrabold mb-3" style={{ color: C.label }}>Certifications</h3>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm leading-snug" style={{ color: C.label2 }}>
                    {[
                      ['Programming with Google Go Specialization', 'University of California (Coursera)'],
                      ['Introduction to Machine Learning in Production', 'DeepLearning.AI'],
                      ['Neural Networks and Deep Learning', 'DeepLearning.AI'],
                      ['Improving Deep Neural Networks', 'DeepLearning.AI'],
                      ['Structuring Machine Learning Projects', 'DeepLearning.AI'],
                      ['Data Science Specialization', 'Johns Hopkins University (Coursera)'],
                      ['Python for Everybody', 'University of Michigan (Coursera)'],
                      ['Mastering Hyperledger Chaincode Development using GoLang', 'Udemy'],
                      ['Blockchain Developer Certification, Hyperledger Fabric', 'Wipro Limited'],
                    ].map(([name, by]) => (
                      <li key={name}>
                        <span className="font-semibold" style={{ color: C.label }}>{name}</span>
                        <span style={{ color: C.label3 }}> · {by}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contact" className="py-20 px-5 sm:px-8 pb-32">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="rounded-2xl p-9 sm:p-14 text-center" style={{ background: C.forest }}>
            <h2 className="font-marvin text-white mb-4" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 0.95 }}>
              LET&apos;S GEEK OUT
            </h2>
            <p className="text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed text-white/75">
              I love collaborating — on AI systems, on side projects, or on a badminton court.
              Whichever it is, my inbox is open.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a data-goatcounter-click="email-contact" href="mailto:ritvikjoshi97@gmail.com" className="btn btn-invert">
                <Mail size={15} /> ritvikjoshi97@gmail.com
              </a>
              <a data-goatcounter-click="linkedin-contact" href="https://linkedin.com/in/ritvik-joshi-327508ba" target="_blank" rel="noopener noreferrer"
                className="btn" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
                <Linkedin size={15} /> LinkedIn
              </a>
              <a data-goatcounter-click="github-contact" href="https://github.com/RitvikJoshi97" target="_blank" rel="noopener noreferrer"
                className="btn" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
                <Github size={15} /> GitHub
              </a>
            </div>
            <p className="text-xs mt-7 text-white/50">
              <MapPin size={11} className="inline mr-1" />
              London, UK
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 px-5 sm:px-8 text-center text-xs"
      style={{ color: C.label3, borderTop: `1.5px solid ${C.sep}` }}>
      © {new Date().getFullYear()} Ritvik Joshi &nbsp;·&nbsp;
      <a data-goatcounter-click="fasterfoods-footer" href="https://fasterfoods.co.uk" target="_blank" rel="noopener noreferrer"
        className="hover:underline" style={{ color: C.forest }}>fasterfoods.co.uk</a>
      &nbsp;·&nbsp; built with too many tiny demos
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RitvikPage() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.label }}>
      <Nav />
      <Hero />
      <StatsStrip />
      <WorkSection />
      <FasterFoodsSection />
      <ProjectsSection />
      <SportSection />
      <BeyondSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
