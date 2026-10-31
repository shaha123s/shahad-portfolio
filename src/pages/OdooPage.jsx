import { useEffect, useState } from 'react'
import odooLogo from '../assets/odoo.png'

const navItems = [
  { id: 'top', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certification', label: 'Certification' },
  { id: 'contact', label: 'Contact' },
]

const experience = [
  {
  icon: '⚙️',
  title: 'Real business module configuration',
  text: 'Configured and used Odoo modules in real business operations — Point of Sale (including a restaurant client), Accounting, Inventory, Sales, Purchases, and HR/Attendance/Payroll — working hands-on with real transactions, not just setup.',
},
  {
    icon: '🛒',
    title: 'End-to-end client onboarding',
    text: 'Onboarded a real client company onto Odoo end-to-end: entered and organized product catalogs, and configured the Sales module to track orders and monitor sales performance.',
  },
  {
    icon: '🍽️',
    title: 'Restaurant POS setup',
    text: 'Set up and configured a Point of Sale (POS) system for a restaurant client, including full menu/product entry, to support daily order operations.',
  },
  {
    icon: '🧑‍💼',
    title: 'HR & payroll coordination',
    text: 'Configured the HR/Attendance module to track employee working hours, coordinating with an accountant to ensure accurate payroll setup and processing.',
  },
  {
    icon: '✅',
    title: 'Testing & validation',
    text: 'Performed system testing and validation across configured modules, identifying and reporting configuration gaps before deployment.',
  },
  {
    icon: '🤝',
    title: 'Stakeholder coordination',
    text: 'Coordinated with both technical and non-technical stakeholders, including business owners and an accountant, to gather requirements and deliver working solutions.',
  },
  {
    icon: '🎨',
    title: 'Supporting UI design',
    text: 'Designed supporting frontend interfaces and UI mockups (HTML, CSS, JavaScript, Figma) aligned with business requirements.',
  },
]

const skillGroups = [
  { icon: '⚙️', title: 'ERP', items: ['Sales', 'Inventory', 'Point of Sale', 'HR / Attendance', 'Accounting coordination'] },
  { icon: '🧩', title: 'Module work', items: ['Configuration', 'System testing', 'Validation'] },
  { icon: '💻', title: 'Frontend & UI', items: ['HTML5', 'CSS3', 'JavaScript', 'Figma'] },
  { icon: '🛠️', title: 'Tools', items: ['Git', 'GitHub', 'Jira', 'Notion'] },
]

const stats = [
  { value: '2', label: 'Real client deployments' },
  { value: '4+', label: 'Odoo modules configured' },
  { value: 'Certified', label: 'Odoo Functional' },
]

const OdooPage = () => {
  const [navElevated, setNavElevated] = useState(false)
  const [activeSection, setActiveSection] = useState('top')

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'))

    const handleScroll = () => {
      setNavElevated(window.scrollY > 16)
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= 120 && rect.bottom > 120
      })
      setActiveSection(current?.id ?? 'top')
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden">
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          navElevated
            ? 'bg-slate-900/60 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.35)] border-b border-white/10'
            : 'bg-transparent backdrop-blur-sm border-b border-white/6'
        }`}
      >
        <div className={`mx-auto flex max-w-5xl items-center justify-between px-6 lg:px-14 ${navElevated ? 'py-3' : 'py-5'}`}>
          <a href="#top" className="text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-white">Shahad</p>
            <p className="text-xs text-slate-400">Odoo ERP Consultant</p>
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
      </header>

      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />
      <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-sky-500/8 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 sm:px-10 lg:px-14">
        <section id="top" className="mb-16 scroll-mt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm font-medium text-cyan-200">Available for Odoo & ERP roles</span>
          </div>

          <p className="text-sm font-bold text-cyan-300/80 uppercase tracking-widest mb-3">Odoo ERP Functional Consultant</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">Shahad Brighish</h1>
          <p className="text-slate-400 leading-relaxed text-base sm:text-lg max-w-2xl">
            Odoo ERP Functional Consultant with hands-on training experience configuring and deploying Odoo modules for real client businesses, including retail and restaurant/POS environments. Certified in Odoo Functional configuration, with practical experience across Sales, Inventory, Point of Sale, HR/Attendance, and Accounting coordination.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 max-w-2xl">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-center backdrop-blur-sm">
                <p className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">{s.value}</p>
                <p className="mt-2 text-xs text-slate-400 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
            <h2 className="text-2xl font-bold text-white">Odoo ERP experience</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {experience.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.24)] transition duration-500 hover:-translate-y-1 hover:border-cyan-400/40 backdrop-blur-sm"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan-500/10 blur-2xl transition duration-700 group-hover:bg-cyan-500/20" />
                <div className="relative z-10">
                  <span className="text-2xl">{item.icon}</span>
                  <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
            <h2 className="text-2xl font-bold text-white">Skills</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 text-2xl ring-1 ring-cyan-400/20">
                  {group.icon}
                </div>
                <h3 className="mt-4 text-sm font-bold text-white">{group.title}</h3>
                <div className="mt-3 space-y-1.5">
                  {group.items.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
                      <p className="text-xs text-slate-300">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="certification" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
            <h2 className="text-2xl font-bold text-white">Certification</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm flex flex-col sm:flex-row items-center gap-6">
            <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-950/75 border border-white/10 p-3">
              <img src={odooLogo} alt="Odoo certification logo" className="max-h-16 object-contain" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Certification</p>
              <h3 className="mt-1 text-lg font-bold text-white">Odoo Functional Certification</h3>
              <p className="mt-1 text-sm text-slate-400">Verified knowledge of Odoo functional configuration and workflows.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 p-10 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-3">Let's talk</h2>
            <p className="text-slate-400 mb-6">Available for Odoo functional consulting and ERP configuration roles.</p>
            <div className="flex flex-col sm:flex-row gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Email</p>
                <a href="mailto:ssf9219@gmail.com" className="mt-1 block text-lg font-bold text-white hover:text-cyan-300 transition">
                  ssf9219@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Phone</p>
                <p className="mt-1 text-lg font-bold text-white">0950535918</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-cyan-300/70 font-bold">Location</p>
                <p className="mt-1 text-lg font-bold text-white">Sharjah, UAE</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default OdooPage
