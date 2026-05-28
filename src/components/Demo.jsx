import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'
import { TOURS } from '../data.js'

export default function Demo() {
  return (
    <section id="demonstracao" className="py-28 bg-ink text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionTitle
            index="05"
            tag="Demonstração"
            title="Veja o tour virtual na prática"
            subtitle="Navegue pelos exemplos abaixo em 360° ou abra em tela cheia para a experiência completa."
            center
            light
          />
        </Reveal>

        <div className="mt-16 flex flex-col gap-12">
          {TOURS.map((tour, i) => (
            <Reveal key={tour.url} delay={i * 120}>
              <figure className="group">
                <div className="relative w-full aspect-video rounded-[1.75rem] overflow-hidden ring-1 ring-white/15 shadow-2xl bg-black">
                  <iframe
                    src={tour.url}
                    title={tour.title}
                    className="absolute inset-0 w-full h-full"
                    allow="fullscreen; accelerometer; gyroscope"
                    allowFullScreen
                    loading="lazy"
                  />
                  <span className="absolute top-5 left-5 bg-[#CC1316] text-white text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full shadow">
                    360°
                  </span>
                </div>
                <figcaption className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl">{tour.title}</h3>
                    <p className="text-white/65 mt-1 font-sans">{tour.desc}</p>
                  </div>
                  <a
                    href={tour.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-ink hover:bg-[#CC1316] hover:text-white font-semibold px-6 py-3 rounded-full transition-all"
                  >
                    Abrir em tela cheia
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
