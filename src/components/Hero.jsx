import { HERO_IMG, TOUR_URL } from '../data.js'

export default function Hero() {
  return (
    <section id="topo" className="relative min-h-screen flex items-end overflow-hidden bg-ink">
      <img
        src={HERO_IMG}
        alt="Estudantes e ambiente da Maple Bear Montes Claros"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* overlays leves: foto bem visível, leitura garantida embaixo */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10" />
      <div className="absolute inset-0 bg-[#CC1316]/10 mix-blend-multiply" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-20 pt-36">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6 opacity-0 animate-[fadeUp_0.7s_ease_forwards]">
            <span className="h-px w-10 bg-[#CC1316]" />
            <span className="text-[0.7rem] font-bold tracking-[0.34em] uppercase text-white/85">
              Welcome · Maple Bear Montes Claros
            </span>
          </div>

          <h1 className="font-display font-medium text-white leading-[0.98] tracking-[-0.02em] text-5xl sm:text-6xl lg:text-7xl opacity-0 animate-[fadeUp_0.8s_ease_0.1s_forwards]">
            Visualize a escola e{' '}
            <span className="text-[#CC1316]">transforme</span> a experiência de pais e alunos
          </h1>

          <p className="mt-7 max-w-2xl text-lg sm:text-xl text-white/85 font-sans leading-relaxed opacity-0 animate-[fadeUp_0.8s_ease_0.25s_forwards]">
            Uma experiência imersiva em 360° que leva a Maple Bear até cada família —
            de qualquer cidade, a qualquer hora, antes mesmo da primeira visita.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4 opacity-0 animate-[fadeUp_0.8s_ease_0.4s_forwards]">
            <a
              href={TOUR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-[#CC1316] hover:bg-[#A50F12] text-white font-semibold tracking-tight px-8 py-4 rounded-full transition-all shadow-xl shadow-black/20 hover:-translate-y-0.5"
            >
              Ver o Tour Virtual
              <svg className="transition-transform group-hover:translate-x-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white font-semibold tracking-tight px-8 py-4 rounded-full transition-colors"
            >
              Conhecer a proposta
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/15 pt-8 opacity-0 animate-[fadeUp_0.8s_ease_0.55s_forwards]">
            {[
              { n: '360°', l: 'Navegação imersiva' },
              { n: '24h', l: 'Disponível sempre' },
              { n: '+30%', l: 'Mais conversão' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl sm:text-4xl text-white">{s.n}</div>
                <div className="mt-1 text-sm text-white/70 font-sans">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
