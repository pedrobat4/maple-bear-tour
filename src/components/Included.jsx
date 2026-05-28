import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'
import { INCLUDED } from '../data.js'

export default function Included() {
  return (
    <section id="incluso" className="py-28 bg-cream">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionTitle
            index="06"
            tag="O que está incluso"
            title="Tudo o que você recebe no pacote"
          />
        </Reveal>

        <div className="mt-14">
          {INCLUDED.map((item, i) => (
            <Reveal key={item} delay={(i % 4) * 70}>
              <div className="group flex items-center gap-5 py-5 border-t border-ink/10 last:border-b">
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[#CC1316] flex items-center justify-center group-hover:bg-[#CC1316] transition-colors">
                  <svg className="text-[#CC1316] group-hover:text-white transition-colors" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-lg text-ink font-medium font-sans">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
