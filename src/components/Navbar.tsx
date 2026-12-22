import { useState, type MouseEvent } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Awards' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sections.map((section) => section.id))

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    setOpen(false)
    const target = document.getElementById(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 86
    window.scrollTo({ top, behavior: 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 py-3 sm:px-5 sm:py-4">
      <nav className="site-nav mx-auto flex max-w-[1400px] items-center justify-between border border-white/10 bg-[#17211c]/90 px-4 py-3 text-[#f4f1e9] shadow-[0_12px_42px_rgba(13,20,16,0.18)] backdrop-blur-xl sm:rounded-full sm:px-5">
        <a href="#home" onClick={(event) => navigate(event, 'home')} className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#aab69d]/50 font-mono text-[10px] text-[#d8dfd1]">DM</span>
          <span className="hidden text-xs font-semibold tracking-tight sm:block">Deepika Mohansivakumar</span>
        </a>

        <div className="hidden items-center gap-4 xl:flex 2xl:gap-5">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} onClick={(event) => navigate(event, section.id)}
              className={`nav-link whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${active === section.id ? 'active text-[#d8dfd1]' : 'text-[#aeb6aa] hover:text-white'}`}>
              {section.label}
            </a>
          ))}
        </div>

        <a href="mailto:deepika.mohansivakumar2006@gmail.com" className="hidden items-center gap-2 border-b border-[#aab69d]/70 pb-1 text-[10px] font-semibold text-[#dce2d5] transition hover:border-white hover:text-white xl:inline-flex">
          Let’s talk <ArrowUpRight size={13} />
        </a>
        <button type="button" onClick={() => setOpen((value) => !value)} className="flex h-9 w-9 items-center justify-center text-[#e2e4dc] xl:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="mx-auto mt-2 max-w-[1400px] border border-white/10 bg-[#17211c]/[0.98] p-3 text-[#f4f1e9] shadow-2xl backdrop-blur-xl sm:rounded-2xl xl:hidden">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {sections.map((section, index) => (
              <a key={section.id} href={`#${section.id}`} onClick={(event) => navigate(event, section.id)}
                className={`flex items-center gap-2 px-3 py-3 text-xs ${active === section.id ? 'text-[#d8dfd1]' : 'text-[#aeb6aa] hover:text-white'}`}>
                <span className="font-mono text-[9px] text-[#75816c]">0{index + 1}</span>{section.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
