import Reveal from './Reveal.jsx'
import { WHATSAPP_URL, WHATSAPP_NUMBER } from '../data.js'

export default function Footer() {
  return (
    <footer id="contato" className="bg-[#CC1316] text-white relative overflow-hidden">
      <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-white/10" />
      <div className="absolute -bottom-32 -left-24 w-[26rem] h-[26rem] rounded-full bg-white/5" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 py-28 text-center">
        <Reveal>
          <span className="text-[0.7rem] font-bold tracking-[0.3em] uppercase text-white/70">
            Vamos conversar
          </span>
          <h2 className="mt-6 font-display font-medium leading-[1.02] tracking-[-0.02em] text-4xl sm:text-6xl max-w-3xl mx-auto">
            Vamos juntos inovar na visita virtual da Maple Bear
          </h2>
          <p className="mt-7 text-lg text-white/85 max-w-xl mx-auto font-sans">
            Fale com a gente pelo WhatsApp e leve a experiência de tour 360° para a sua escola.
            Respondemos rápido e tiramos todas as suas dúvidas.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 bg-white text-[#CC1316] font-bold text-lg px-9 py-4 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-2xl"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm0 18.13c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 01-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.82c0 4.54-3.7 8.21-8.23 8.21zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
            </svg>
            Falar no WhatsApp
          </a>

          <p className="mt-6 font-display text-2xl text-white">{WHATSAPP_NUMBER}</p>
        </Reveal>

        <div className="mt-20 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/70 text-sm font-sans">
          <span>© {new Date().getFullYear()} · Tour Virtual — Maple Bear Montes Claros</span>
          <span>Tour 360° · Conteúdo · Landing Page</span>
        </div>
      </div>
    </footer>
  )
}
