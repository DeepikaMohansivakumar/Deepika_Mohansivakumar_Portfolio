import { useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'achievements', label: 'Awards' },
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
    const top = target.getBoundingClientRect().top + window.scrollY - 92
    window.scrollTo({ top, behavior: 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-3 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#20231f]/10 bg-[#f5f3ed]/95 px-4 py-3 shadow-[0_8px_30px_rgba(32,35,31,0.06)] backdrop-blur-xl sm:px-6">
        <a href="#home" onClick={(event) => navigate(event, 'home')} className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#20231f] font-serif text-sm text-white">DM</span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">Deepika Mohansivakumar</span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} onClick={(event) => navigate(event, section.id)}
              className={`nav-link text-xs font-semibold ${active === section.id ? 'active text-[#20231f]' : 'text-[#74786f]'}`}>
              {section.label}
            </a>
          ))}
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} className="flex h-9 w-9 items-center justify-center lg:hidden"
          aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#20231f]/10 bg-[#f5f3ed] p-3 shadow-xl lg:hidden">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} onClick={(event) => navigate(event, section.id)}
              className={`block rounded-xl px-4 py-3 text-sm font-medium ${active === section.id ? 'bg-[#e6e8df] text-[#20231f]' : 'text-[#74786f]'}`}>
              {section.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
