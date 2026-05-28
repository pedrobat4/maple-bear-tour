import Reveal from './Reveal.jsx'
import { FAMILY_CARDS } from '../data.js'

export default function FamiliesHighlight() {
  return (
    <section className="py-28 bg-[#CC1316] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display italic text-white/70 text-lg">(03)</span>
              <span className="text-[0.7rem] font-bold tracking-[0.28em] uppercase text-white/70">
                Oportunidade
              </span>
              <span className="h-px w-12 bg-white/40" />
            </div>
            <h2 className="font-display font-medium leading-[1.02] tracking-[-0.02em] text-4xl sm:text-6xl">
              Conquiste as famílias que vêm de{' '}
              <span className="text-white/70">fora</span> de Montes Claros
            </h2>
            <p className="mt-7 text-lg text-white/85 leading-relaxed font-sans max-w-2xl">
              Boa parte dos alunos vem de outras cidades da região — e muitas famílias precisam
              decidir <span className="font-semibold text-white">sem conseguir visitar a escola pessoalmente</span>.
              O tour virtual elimina essa barreira e leva a Maple Bear até elas.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-px bg-white/20 rounded-3xl overflow-hidden">
          {FAMILY_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 130}>
              <div className="h-full bg-[#CC1316] p-9 hover:bg-[#B91114] transition-colors">
                <div className="font-display text-5xl text-white/30">0{i + 1}</div>
                <h3 className="mt-5 font-display text-2xl">{c.title}</h3>
                <p className="mt-3 text-white/80 leading-relaxed font-sans">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
