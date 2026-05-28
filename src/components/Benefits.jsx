import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'
import { BENEFITS } from '../data.js'

export default function Benefits() {
  return (
    <section id="beneficios" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionTitle
            index="04"
            tag="Benefícios"
            title="Por que investir em um Tour Virtual"
            subtitle="Vantagens reais para a escola, para a equipe de matrículas e para as famílias."
          />
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 90}>
              <div className="group flex gap-5 py-7 border-t border-ink/10 hover:border-[#CC1316] transition-colors">
                <span className="font-display text-2xl text-[#CC1316]/40 group-hover:text-[#CC1316] transition-colors leading-none pt-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink leading-snug">{b.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted leading-relaxed font-sans">{b.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
