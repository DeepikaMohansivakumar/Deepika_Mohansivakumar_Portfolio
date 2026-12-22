import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Contact() {
  const [status, setStatus] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const data = new FormData(form)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    setStatus('Opening your email application…')
    window.location.href = `mailto:deepika.mohansivakumar2006@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="bg-[#2b2025] py-24 text-[#f5f3ed] sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
        <div>
          <p className="eyebrow mb-5 !text-[#d1b9be]">08 / Contact</p>
          <h2 className="display-font section-title">Let’s start<br /><span className="italic text-[#d1b9be]">a conversation.</span></h2>
          <div className="mt-10 space-y-3 text-sm text-[#d1d4ca]">
            <a href="mailto:deepika.mohansivakumar2006@gmail.com" className="flex items-center gap-3 hover:text-white"><Mail size={16} /> deepika.mohansivakumar2006@gmail.com</a>
            <a href="https://www.linkedin.com/in/deepika-mohansivakumar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
            <a href="https://github.com/DeepikaMohansivakumar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
          </div>
        </div>

        <form onSubmit={submit} noValidate={false} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#d1b9be]">
              Name
              <input name="name" required minLength={2} placeholder="Your name" className="mt-3 w-full border-0 border-b border-[#f5f3ed]/20 bg-transparent py-3 text-base normal-case tracking-normal text-white outline-none placeholder:text-[#b6a8aa] focus:border-[#d1b9be]" />
            </label>
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#d1b9be]">
              Email
              <input name="email" type="email" required placeholder="you@example.com" className="mt-3 w-full border-0 border-b border-[#f5f3ed]/20 bg-transparent py-3 text-base normal-case tracking-normal text-white outline-none placeholder:text-[#b6a8aa] focus:border-[#d1b9be]" />
            </label>
          </div>
          <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#d1b9be]">
            Message
            <textarea name="message" required minLength={10} rows={4} placeholder="Tell me about your opportunity or project…" className="mt-3 w-full resize-none border-0 border-b border-[#f5f3ed]/20 bg-transparent py-3 text-base normal-case tracking-normal text-white outline-none placeholder:text-[#b6a8aa] focus:border-[#d1b9be]" />
          </label>
          <div className="flex items-center gap-4">
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ed] px-6 py-3.5 text-sm font-semibold text-[#2b2025] transition hover:bg-[#ead8db]">
              Send message <ArrowUpRight size={17} />
            </button>
            {status && <p role="status" className="text-sm text-[#d1b9be]">{status}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
