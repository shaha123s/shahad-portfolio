import { useEffect, useState } from 'react'

const navItems = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
]

const services = [
  {
    icon: '🎬',
    title: 'Short-form reels',
    text: 'Fast-paced, scroll-stopping edits for Instagram Reels, TikTok, and YouTube Shorts.',
  },
  {
    icon: '📱',
    title: 'Social media content',
    text: 'Platform-ready video content tailored to each channel\'s format and audience.',
  },
  {
    icon: '✂️',
    title: 'Cutting & pacing',
    text: 'Clean cuts, tight pacing, and rhythm that keeps viewers watching until the end.',
  },
  {
    icon: '🎨',
    title: 'Captions & motion text',
    text: 'Styled captions, text overlays, and motion graphics that boost engagement and retention.',
  },
  {
    icon: '🎵',
    title: 'Sound design',
    text: 'Music selection, sound effects, and audio syncing that match the mood of each edit.',
  },
  {
    icon: '⚡',
    title: 'Quick turnaround',
    text: 'Efficient workflow built for the fast pace of freelance and client work.',
  },
]

const tools = ['CapCut', 'inShot' , 'Adobe premiere']

const reels = [
  { id: 'YFQK35pbNas', title: 'Reel edit 1' },
  { id: 'ZghMcCmB6Lk', title: 'Reel edit 2' },
  { id: 'v9tVJLYPBeI', title: 'Reel edit 3' },
    { id: '5H7_qx8hk6o', title: 'Reel edit 4' },
  { id: 'zAGqIFbfUyU', title: 'Reel edit 5' },
]

const EditingPage = () => {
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
            <p className="text-xs text-slate-400">Video Editor</p>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium transition ${
                  activeSection === item.id
                    ? 'text-pink-300 underline decoration-pink-500/50 underline-offset-8'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-500/10 blur-[100px]" />
      <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-purple-500/8 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 sm:px-10 lg:px-14">
        <section id="top" className="mb-16 scroll-mt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-500/10 px-4 py-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-sm font-medium text-pink-200">Available for freelance edits</span>
          </div>

          <p className="text-sm font-bold text-pink-300/80 uppercase tracking-widest mb-3">Video Editor</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">Shahad Brighish</h1>
          <p className="text-slate-400 leading-relaxed text-base sm:text-lg max-w-2xl">
            I edit short-form reels and social media content that's built to stop the scroll — clean cuts, tight pacing,
            styled captions, and sound design that keeps viewers watching. Freelance video editor working with
            CapCut and inShot.
          </p>
        </section>

        <section id="work" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
            <h2 className="text-2xl font-bold text-white">Recent work</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reels.map((reel) => (
              <div
                key={reel.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 aspect-video backdrop-blur-sm"
              >
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${reel.id}`}
                  title={reel.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-500">New edits added regularly — check back soon.</p>
        </section>

        <section id="services" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
            <h2 className="text-2xl font-bold text-white">Services</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.24)] transition duration-500 hover:-translate-y-1 hover:border-pink-400/40 backdrop-blur-sm"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-pink-500/10 blur-2xl transition duration-700 group-hover:bg-pink-500/20" />
                <div className="relative z-10">
                  <span className="text-2xl">{item.icon}</span>
                  <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="tools" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
            <h2 className="text-2xl font-bold text-white">Tools</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-pink-400/20 bg-pink-500/10 px-5 py-2.5 text-sm font-medium text-pink-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-pink-500/10 to-purple-500/5 p-10 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-3">Let's work together</h2>
            <p className="text-slate-400 mb-6">Available for freelance video editing projects.</p>
            <div className="flex flex-col sm:flex-row gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-pink-300/70 font-bold">Email</p>
                <a href="mailto:ssf9219@gmail.com" className="mt-1 block text-lg font-bold text-white hover:text-pink-300 transition">
                  ssf9219@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-pink-300/70 font-bold">Phone</p>
                <p className="mt-1 text-lg font-bold text-white">0950535918</p>
              </div>
            
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default EditingPage
