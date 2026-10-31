import { useEffect, useMemo, useState } from 'react'
import heroImage from '../assets/kk.png'
import bloomImage from '../assets/image_2026-03-29_14-11-25.png'
import careImage from '../assets/care.png'
import greenImage from '../assets/gar.jpg'
import phar from '../assets/mm.png'
import odooLogo from '../assets/odoo.png'
import corsLogo from '../assets/cors.png'
import dataLogo from '../assets/data.png'
import pyLogo from '../assets/py.png'
import logo2 from '../assets/mmm.png'
import via from '../assets/viaImage.jpg'
import carStoryImage from '../assets/car-story-clean.png'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const skillGroups = [
  {
    title: 'Languages',
    icon: '🧠',
    items: ['Dart', 'JavaScript', 'SQL', 'Python (Basic)'],
  },
  {
    title: 'Frontend & Mobile',
    icon: '📱',
    items: ['Flutter', 'React', 'HTML', 'CSS', 'Vue (Basic)'],
  },
  {
    title: 'Backend & API',
    icon: '🧩',
    items: ['REST APIs', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'ERP & Business',
    icon: '⚙️',
    items: ['Odoo ERP', 'Workflow Design', 'Data Modeling'],
  },
  {
    title: 'Tools',
    icon: '🛠️',
    items: ['GitHub', 'Jira', 'Figma', 'Notion', 'Netlify', 'Claude', 'Cursor'],
  },
]

const projects = [
   {
    title: 'BloomBelly',
    description:
      'Graduation project (team): pregnancy companion app with doctor-managed accounts, weekly fetal development tracking, and personalized experiences for different user types. My role: Flutter UI and Supabase integration.',
    tech: ['Flutter', 'Supabase', 'Figma'],
    video: 'https://youtube.com/shorts/6ENB5rkpDCg',
    image: bloomImage,
  },
  {
    title: 'CareConnect',
    description:
      'Semester project: two apps (parents + caregivers) connecting families with trusted childcare providers, with booking and reviews. I led requirements analysis and UX/UI design (Figma), built the Flutter frontend, and worked on the Supabase data layer.',
    tech: ['Flutter', 'Supabase', 'Figma', 'Jira'],
    video: 'https://youtu.be/_YQQHAR_vbQ',
    image: careImage,
  },
  {
    title: 'Interactive Kids Storybooks',
    description:
      'Interactive Arabic storybook web apps for toddlers: branching choices, name/gender/photo personalization, narration, 3D page flip, animated SVG scenes, music and sound effects, and a printable certificate.',
    tech: ['React', 'Vite', 'Web Audio', 'SVG & CSS'],
    href: 'https://github.com/shaha123s/car_story',
    demo: 'https://resplendent-empanada-3fff3b.netlify.app/',
    image: carStoryImage,
    contain: true,
    type: 'Web',
    
  },
  {
    title: 'Pharmacy Management System',
    description:
      'Flutter admin dashboard for inventory, medicine tracking, and pharmacy operations, with Supabase backend, role-based authentication, and real-time data sync.',
    tech: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL'],
    image: phar,
   
  },
  {
    title: 'Via',
    description:
      'Solo project: a two-sided delivery app built with Flutter and Supabase, with separate customer and driver interfaces, role-based accounts, and order management.',
    tech: ['Flutter', 'Dart', 'Supabase'],
    href: 'https://github.com/shaha123s/delivery_app',
    image: via,
    
  },
 
  {
    title: 'Green Garden',
    description:
      'Responsive brand website for a landscaping startup, built with plain HTML, CSS, and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  
    href: 'https://github.com/shaha123s/green-garden',
    image: greenImage,
    type: 'Web',
  },
]

const experiences = [
  {
  role: 'Frontend Developer & Odoo Functional Trainee',
  company: 'Techno Solution · May 2025 – Nov 2025',
  description:
    'Built the frontend of the company website (HTML, CSS, JavaScript). Implemented Odoo in 3 deployments (internal system, a restaurant, a client company): Sales, Purchases, Inventory, Accounting, HR, and POS with real company data. Completed 2 months of intensive Odoo functional training first.',
},
]

const education = {
  title: 'B.Sc. Computer Engineering — Software Engineering',
  subtitle: 'Al-Sham Private University · 2020 – 2025',
  description:
    'Graduation project: BloomBelly, a pregnancy companion app built with Flutter and Supabase.',
}

const certifications = [
  {
    title: 'Getting Started with Front-End and Web Development',
    href: 'https://coursera.org/verify/TOCA3B6NPEGQ',
    image: corsLogo,
    subtitle: 'IBM via Coursera',
  },
  {
    title: 'Odoo Functional Certification',
    href: 'https://drive.google.com/file/d/1X1UwqRYfDzb9AiJavD43IxSny2Z1rD9I/view?usp=drive_link',
    image: odooLogo,
    subtitle: 'Odoo Functional Certification',
  },
  {
    title: 'Data Analytics Essentials',
    href: 'https://drive.google.com/file/d/1nXFSw3xPDuQS9x_EhuEtVibsZ8V7zCgX/view?usp=drive_link',
    image: dataLogo,
    subtitle: 'Cisco Networking Academy',
  },
  {
    title: 'Data Science Essentials with Python',
    href: 'https://drive.google.com/file/d/16LpB_oWGvUwF9toPgyg1M21OTZakAfAm/view?usp=drive_link',
    image: pyLogo,
    subtitle: 'Python & Data Science',
  },
]

const socials = [
  { label: 'GitHub', href: 'https://github.com/shaha123s' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shahad-brighish-4a67b239b',
  },
]

const SectionTitle = ({ label, title, description }) => (
  <div className="mb-12 max-w-4xl">
    <div className="inline-flex items-center gap-3 mb-4">
      <div className="h-1 w-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
      <p className="text-xs tracking-widest uppercase text-cyan-300/70 font-medium">
        {label}
      </p>
    </div>
    <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{title}</h2>
    {description ? (
      <p className="mt-5 text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl">{description}</p>
    ) : null}
  </div>
)

const SkillCard = ({ icon, title, items }) => (
  <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.38)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-slate-900/70 backdrop-blur-sm">
    <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl transition duration-700 group-hover:bg-cyan-500/20" />
    <div className="relative z-10">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 text-3xl text-cyan-300 ring-1 ring-cyan-400/20">
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
      <div className="mt-5 space-y-2">
        {items.map((skill) => (
          <div key={skill} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
            <p className="text-slate-300 text-sm font-medium">{skill}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const btn =
  'inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-cyan-400 to-blue-400 px-3 py-2 text-xs font-bold text-slate-950 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(6,182,212,0.16)]'

const ProjectCard = ({ title, description, tech, href, demo, video, image, contain, type = 'App', featured }) => (
  <div className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-slate-950/60 p-0 shadow-[0_20px_80px_rgba(6,16,34,0.45)] transition duration-500 ease-out hover:-translate-y-2 hover:scale-[1.003] hover:ring-1 hover:ring-cyan-400/20 hover:shadow-[0_30px_120px_rgba(6,182,212,0.12)] backdrop-blur-sm card-glow">
    <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-cyan-500/6 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
    <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
      <div className="relative overflow-hidden rounded-t-[28px] md:rounded-l-[28px] md:rounded-tr-none border-b md:border-b-0 md:border-r border-white/6 bg-slate-950/80">
        {image ? (
          <img
            src={image}
            alt={`${title} screenshot`}
            className={`w-full h-48 sm:h-56 md:h-full transition-transform duration-500 ease-out group-hover:scale-105 ${contain ? 'object-contain p-2' : 'object-cover'}`}
          />
        ) : (
          <div className="w-full h-48 bg-slate-900/60" />
        )}
        <div className="absolute left-4 top-4 rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200 ring-1 ring-cyan-300/12">{type}</div>
      </div>

      <div className="relative z-10 p-6 md:p-8 flex flex-col justify-between">
        <div>
          {featured ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/12 bg-cyan-500/6 px-3 py-1.5 mb-4 transition duration-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400/80" />
              <span className="text-xs font-medium text-cyan-200">Featured</span>
            </div>
          ) : null}
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 leading-relaxed text-sm md:text-base">{description}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tech.map((label) => (
              <span key={label} className="rounded-full border border-cyan-400/20 bg-slate-900/50 px-3 py-1 text-xs font-medium text-cyan-200 transition duration-300">
                {label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {demo ? (
              <a href={demo} target="_blank" rel="noreferrer" className={btn}>
                Live Demo
                <span className="text-sm">↗</span>
              </a>
            ) : null}
            {video ? (
              <a href={video} target="_blank" rel="noreferrer" className={btn}>
                Watch Demo
                <span className="text-sm">▶</span>
              </a>
            ) : null}
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className={btn}>
                View Code
                <span className="text-sm">↗</span>
              </a>
            ) : (
              <span className="text-xs text-slate-400">Private repo · code on request</span>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
)

const InfoCard = ({ title, subtitle, description }) => (
  <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.28)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 backdrop-blur-sm">
    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl transition duration-700 group-hover:bg-cyan-500/20" />
    <div className="relative z-10">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      {subtitle ? <p className="mt-3 text-xs uppercase tracking-widest text-cyan-300/80 font-medium">{subtitle}</p> : null}
      <p className="mt-5 text-slate-400 leading-relaxed">{description}</p>
    </div>
  </div>
)

function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [navElevated, setNavElevated] = useState(false)

  const stats = useMemo(
    () => [
      { label: 'Projects built', value: '6' },
      { label: 'Odoo deployments', value: '3' },
      { label: 'Main stack', value: 'Flutter' },
    ],
    [],
  )

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'))

    const handleScroll = () => {
      setNavElevated(window.scrollY > 16)

      const currentSection = sections.find((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= 120 && rect.bottom > 120
      })

      setActiveSection(currentSection?.id ?? 'home')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.05 },
    )

    document.querySelectorAll('.reveal').forEach((section) => observer.observe(section))
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header
        className={`sticky top-0 z-40 nav-transition transition-all duration-300 ${navElevated ? 'bg-slate-900/60 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.35)] border-b border-white/10' : 'bg-transparent backdrop-blur-sm border-b border-white/6'}`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8 ${navElevated ? 'py-3' : 'py-5'}`}>
          <a href="#home" className="group flex items-center gap-3 text-white transition hover:opacity-80">
            <img src={logo2} alt="Shahad avatar" className="h-12 w-12 rounded-full object-cover ring-1 ring-cyan-300/30 transition group-hover:ring-cyan-300/50" />
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-white">Shahad</p>
              <p className="text-xs text-slate-400">Frontend & Flutter Developer</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium transition ${
                  activeSection === item.id
                    ? 'text-cyan-300 underline decoration-cyan-500/50 underline-offset-8'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <nav className="flex gap-6 overflow-x-auto px-6 pb-3 md:hidden">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="whitespace-nowrap text-sm font-medium text-slate-300 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="overflow-hidden">
        <section id="home" className="relative overflow-hidden px-6 pb-24 pt-20 sm:px-8 lg:px-10">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />
          <div className="absolute right-0 top-32 h-64 w-64 rounded-full bg-sky-500/8 blur-[80px]" />
          <div className="absolute inset-x-0 top-20 h-96 bg-gradient-to-r from-cyan-500/10 via-slate-950 to-sky-500/10 blur-3xl" />

          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 mb-6">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-sm font-medium text-cyan-200">Available for remote & freelance work</span>
              </div>

              <h1 className="mt-8 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl leading-snug">
                Frontend & Flutter Developer building clean, user-friendly apps.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
                I turn ideas into mobile apps with Flutter and modern web experiences with React and JavaScript — simple, fast, and enjoyable to use.
              </p>

              <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#projects"
                  className="glow-btn group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-400 px-8 py-4 text-base font-bold text-slate-950 transition hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:-translate-y-1"
                >
                  View My Work
                  <span className="ml-2 transition group-hover:translate-x-1">↓</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-base font-bold text-white transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:-translate-y-1"
                >
                  Get in Touch
                </a>
                <a
                  href="/Shahad_Brighish_CV.pdf"
                  download
                  className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-base font-bold text-white transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:-translate-y-1"
                >
                  Download CV
                </a>
              </div>

              <div className="mt-16 grid gap-6 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card rounded-2xl border border-white/10 px-6 py-6 text-center shadow-[0_18px_60px_rgba(15,23,42,0.28)]">
                    <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">{stat.value}</p>
                    <p className="mt-3 text-sm text-slate-400 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex justify-center lg:justify-end">
              <div className="group relative w-[260px] sm:w-[360px] md:w-[460px] lg:w-[540px] float-animate">
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition duration-700 group-hover:bg-cyan-500/20" />
                <div className="absolute -right-10 bottom-8 h-32 w-32 rounded-full bg-sky-500/10 blur-3xl transition duration-700 group-hover:bg-sky-500/20" />
                <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/70 p-5 shadow-[0_45px_120px_rgba(6,182,212,0.18)] backdrop-blur-xl transition duration-700 hover:-translate-y-2">
                  <div className="absolute inset-x-0 top-0 h-1 rounded-full bg-gradient-to-r from-cyan-400/70 via-transparent to-sky-400/40 opacity-90" />
                  <div className="relative rounded-[32px] border border-white/10 bg-slate-950/85 p-4 shadow-[0_24px_90px_rgba(15,23,42,0.3)]">
                    <div className="flex items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-cyan-200 shadow-[0_10px_40px_rgba(6,182,212,0.08)]">
                      <span className="font-semibold">Mobile App Showcase</span>
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300 ring-1 ring-cyan-300/20">UI/UX</span>
                    </div>
                    <div className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/90 p-1 shadow-[0_20px_80px_rgba(6,182,212,0.2)]">
                      <img
                        src={heroImage}
                        alt="Mobile app showcase"
                        className="w-full h-[260px] sm:h-[340px] md:h-[420px] lg:h-[520px] rounded-[26px] object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300/75">
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1">Flutter UI</span>
                      <span className="rounded-full bg-slate-900/70 px-3 py-1">Mobile Design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="reveal section-transition px-6 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="About"
              title="Software Engineer passionate about building modern and user-friendly applications."
              description="I combine strong technical foundations with real-world delivery experience to build products that feel polished and perform reliably. My background includes ERP solutions, mobile and web apps, backend fundamentals, and collaborative engineering workflows."
            />

            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_90px_rgba(15,23,42,0.25)] backdrop-blur-sm">
                <div className="absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl transition duration-700 group-hover:bg-cyan-500/15" />
                <div className="relative z-10">
                  <p className="text-lg leading-8 text-slate-300">
                    I am a Software Engineer focused on Flutter mobile development and frontend web development (HTML, CSS, JavaScript), along with Odoo ERP implementation.
                  </p>

                  <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 p-6 ring-1 ring-cyan-400/10">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-lg ring-1 ring-cyan-400/20">
                        💻
                      </div>
                      <p className="mt-4 text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Primary stack</p>
                      <p className="mt-3 text-base font-bold text-white">Flutter, React, REST APIs</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 p-6 ring-1 ring-cyan-400/10">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-lg ring-1 ring-cyan-400/20">
                        🗄️
                      </div>
                      <p className="mt-4 text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Database</p>
                      <p className="mt-3 text-base font-bold text-white">PostgreSQL</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.24)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 backdrop-blur-sm">
                  <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-500/10 blur-xl transition duration-700 group-hover:bg-cyan-500/20" />
                  <div className="relative z-10">
                    <span className="text-2xl">🌍</span>
                    <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold mt-3">Languages</p>
                    <p className="mt-2 text-lg font-bold text-white">Arabic · English</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.24)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 backdrop-blur-sm">
                  <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-500/10 blur-xl transition duration-700 group-hover:bg-cyan-500/20" />
                  <div className="relative z-10">
                    <span className="text-2xl">🕒</span>
                    <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold mt-3">Timezone</p>
                    <p className="mt-2 text-lg font-bold text-white">UTC+3 (Riyadh)</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.24)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 backdrop-blur-sm">
                  <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-500/10 blur-xl transition duration-700 group-hover:bg-cyan-500/20" />
                  <div className="relative z-10">
                    <span className="text-2xl">💻</span>
                    <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold mt-3">Work mode</p>
                    <p className="mt-2 text-lg font-bold text-white">Remote · Freelance</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.24)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 backdrop-blur-sm">
                  <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-500/10 blur-xl transition duration-700 group-hover:bg-cyan-500/20" />
                  <div className="relative z-10">
                    <span className="text-2xl">🎓</span>
                    <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold mt-3">Education</p>
                    <p className="mt-2 text-lg font-bold text-white">B.Sc. Software Eng.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="reveal section-transition px-6 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="Skills"
              title="Core tools and technologies."
              description="From mobile and web interfaces to backend services and ERP systems, I enjoy building maintainable code with modern best practices."
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {skillGroups.map((skill) => (
                <SkillCard key={skill.title} icon={skill.icon} title={skill.title} items={skill.items} />
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="reveal section-transition px-6 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="Projects"
              title="Selected projects."
              description="Each project blends usability, performance, and a clear technical architecture to solve real user needs."
            />

            <div className="grid gap-6 xl:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="reveal section-transition px-6 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="Experience"
              title="Experience & education."
              description="I contribute to every stage of delivery, from requirements through implementation and QA."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {experiences.map((item) => (
                <InfoCard
                  key={item.role}
                  title={item.role}
                  subtitle={item.company}
                  description={item.description}
                />
              ))}
              <InfoCard
                title={education.title}
                subtitle={education.subtitle}
                description={education.description}
              />
            </div>
          </div>
        </section>

        <section id="certifications" className="reveal section-transition px-6 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="Certifications"
              title="Certifications."
              description="I continue to sharpen my skills with certifications that support strong delivery and system design."
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.22)] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 backdrop-blur-sm"
                >
                  <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-cyan-500/10 blur-2xl transition duration-700 group-hover:bg-cyan-500/20" />
                  <div className="relative z-10 space-y-5">
                    {cert.image ? (
                      <div className="flex h-32 items-center justify-center rounded-3xl bg-slate-950/75 border border-white/10 p-4 shadow-[inset_0_0_0_1px_rgba(6,182,212,0.08)]">
                        <img src={cert.image} alt={`${cert.title} logo`} className="max-h-28 object-contain" />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-lg ring-1 ring-cyan-400/20">
                        🏆
                      </div>
                    )}
                    <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Certification</p>
                    <h3 className="text-lg font-bold text-white leading-snug">{cert.title}</h3>
                    {cert.subtitle ? <p className="text-sm text-slate-400">{cert.subtitle}</p> : null}
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-cyan-100"
                    >
                      View Certificate
                      <span className="transition group-hover:translate-x-1">↗</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="reveal section-transition px-6 pb-32 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="Contact"
              title="Let's work together on something great."
              description="I'm actively seeking new opportunities, preferably remote, and available for freelance projects. Also open to on-site roles"
            />

            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr]">
              <div className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_40px_100px_rgba(15,23,42,0.24)] backdrop-blur-sm">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl transition duration-700 group-hover:bg-cyan-500/20" />
                <div className="relative z-10">
                  <p className="text-lg leading-relaxed text-slate-300">
                    I'm passionate about building user-friendly applications and continuously improving my development skills.
                  </p>

                  <div className="mt-12 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-xl ring-1 ring-cyan-400/20">
                        ✉️
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Email</p>
                        <a href="mailto:ssf9219@gmail.com" className="mt-2 block text-lg font-bold text-white hover:text-cyan-300 transition">
                          ssf9219@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-xl ring-1 ring-cyan-400/20">
                        📍
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Location</p>
                        <p className="mt-2 text-lg font-bold text-white">Riyadh, Saudi Arabia</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative overflow-hidden flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-6 py-5 text-white transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/80"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-10" />
                    <div className="relative z-10 flex items-center gap-3">
                      <span className="text-lg">{social.label === 'GitHub' ? '→' : social.label === 'LinkedIn' ? '💼' : '↗'}</span>
                      <span className="font-bold">{social.label}</span>
                    </div>
                    <span className="relative z-10 text-cyan-300 transition group-hover:translate-x-1">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-gradient-to-b from-slate-950 to-slate-950/50 px-6 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-12 md:gap-16">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-cyan-300">Engineer</h3>
                <p className="mt-4 text-slate-400 leading-relaxed">Building elegant, scalable solutions with modern technology stacks.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-cyan-300">Connect</h3>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href="https://github.com/shaha123s"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-300 transition"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.06-.02-2.08-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.35-1.77-1.35-1.77-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.26 1.86 1.26 1.08 1.84 2.84 1.31 3.53 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.4 1.24-3.24-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3.01-.4c1.02.01 2.05.14 3.01.4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.92 1.24 3.24 0 4.63-2.81 5.66-5.49 5.96.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shahad-brighish-4a67b239b"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-300 transition"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d="M20.45 20.45h-3.55v-5.05c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.92 1.3-1.92 2.65v5.14H9.83V9H13v1.56h.05c.42-.8 1.43-1.64 2.94-1.64 3.14 0 3.72 2.06 3.72 4.74v6.35zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM6.9 20.45H3.77V9H6.9v11.45z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-cyan-300">Stack</h3>
                <p className="mt-4 text-slate-400 text-sm">React · Tailwind · Vite</p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-12">
              <div className="flex flex-col gap-4 text-center md:flex-row md:items-center md:justify-between">
                <p className="text-sm text-slate-400">© {new Date().getFullYear()} Shahad Brighish. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
