// Cabeçalho editorial: número de seção, kicker e título serifado.
export default function SectionTitle({ index, tag, title, subtitle, center = false, light = false }) {
  const ink = light ? 'text-white' : 'text-ink'
  const mut = light ? 'text-white/70' : 'text-muted'
  return (
    <div className={`${center ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl'}`}>
      <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
        {index && (
          <span className="font-display text-[#CC1316] text-lg">({index})</span>
        )}
        {tag && (
          <span className={`text-[0.7rem] font-bold tracking-[0.28em] uppercase ${mut}`}>
            {tag}
          </span>
        )}
        <span className={`h-px w-12 ${light ? 'bg-white/40' : 'bg-[#CC1316]/40'}`} />
      </div>
      <h2 className={`mt-5 font-display font-semibold leading-[1.05] tracking-[-0.02em] text-4xl sm:text-5xl ${ink}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-6 text-lg leading-relaxed font-sans ${light ? 'text-white/85' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
