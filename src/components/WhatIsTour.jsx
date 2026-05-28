import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'
import { WHATISTOUR_IMG } from '../data.js'

export default function WhatIsTour() {
  return (
    <section id="tour-virtual" className="py-28 bg-ink text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <Reveal>
            <SectionTitle index="02" tag="Entenda" title="O que é um Tour Virtual?" light />
            <p className="mt-7 text-lg text-white/80 leading-relaxed font-sans">
              É uma visita digital interativa, feita com fotografia profissional em 360°. O
              visitante navega pelos ambientes da escola como se estivesse caminhando por eles —
              girando a câmera, avançando entre os espaços e explorando cada detalhe no seu
              próprio ritmo.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Navegação livre em 360°, no celular ou no computador',
                'Pontos de interesse com informações sobre cada ambiente',
                'Acesso por um único link — sem instalar nada',
              ].map((t) => (
                <li key={t} className="flex items-start gap-4 text-white/90 font-sans border-b border-white/10 pb-4">
                  <span className="font-display text-[#FF6B6E] text-lg leading-none mt-0.5">→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <span className="absolute -top-5 -left-5 z-10 bg-[#CC1316] text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full shadow-lg">
                Visão 360°
              </span>
              <div className="rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img
                  src={WHATISTOUR_IMG}
                  alt="Exemplo de ambiente capturado em 360° na escola"
                  className="w-full object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
