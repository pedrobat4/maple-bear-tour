import Reveal from './Reveal.jsx'
import { WHATSAPP_URL } from '../data.js'

export default function Investment() {
  return (
    <section id="investimento" className="py-28 bg-cream">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="relative rounded-[2.5rem] bg-ink text-white overflow-hidden px-6 sm:px-14 py-16 sm:py-20">
            <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#CC1316]/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#CC1316]/15 blur-3xl" />

            <div className="relative text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="font-display text-[#FF6B6E] text-lg">(07)</span>
                <span className="text-[0.7rem] font-bold tracking-[0.28em] uppercase text-white/60">
                  Investimento
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl">Pacote completo, valor fechado</h2>

              <div className="mt-10 font-display font-medium tracking-[-0.03em] text-6xl sm:text-8xl leading-none">
                R$ 36.000<span className="text-[#FF6B6E]">,00</span>
              </div>

              <p className="mt-6 text-lg text-white/85 font-sans">
                Pagamento: <span className="font-semibold text-white">a combinar</span>
              </p>
              <p className="mt-3 text-white/60 max-w-xl mx-auto font-sans">
                Inclui todo o escopo apresentado — tour virtual, captação profissional, conteúdos,
                landing page, hospedagem e manutenção por 2 anos.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-11 inline-flex items-center gap-2 bg-[#CC1316] hover:bg-[#A50F12] text-white font-semibold text-lg px-9 py-4 rounded-full transition-all hover:-translate-y-0.5 shadow-xl"
              >
                Quero contratar
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
