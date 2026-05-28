import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

export default function About() {
  return (
    <section id="sobre" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionTitle
              index="01"
              tag="Sobre o projeto"
              title="Uma nova forma de apresentar a Maple Bear"
            />
          </Reveal>
          <div className="lg:col-span-7 lg:pt-16 space-y-6">
            <Reveal>
              <p className="text-xl text-ink/80 leading-relaxed font-sans">
                Este projeto cria uma experiência digital completa para a{' '}
                <span className="font-display text-[#CC1316]">Maple Bear Montes Claros</span>:
                um tour virtual em 360° que permite a pais e alunos percorrerem cada espaço da
                escola diretamente do celular ou computador.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-lg text-muted leading-relaxed font-sans">
                Mais do que fotos, é uma visita guiada e imersiva — salas, áreas de convivência,
                estrutura e diferenciais pedagógicos apresentados de forma envolvente, reforçando
                a confiança das famílias e impulsionando as matrículas.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
