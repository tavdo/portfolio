interface HeadingWord {
  text: string
  variant?: 'solid' | 'outline' | 'italic' | 'chrome'
}

interface SectionHeadingProps {
  overline?: string
  words: HeadingWord[]
  layout?: 'stack' | 'split'
  className?: string
}

export default function SectionHeading({
  overline,
  words,
  layout = 'stack',
  className = '',
}: SectionHeadingProps) {
  const heading = (
    <h2 className="font-display text-[clamp(2.2rem,5.6vw,4.6rem)] font-black uppercase leading-[0.88] tracking-[-0.04em]">
      {words.map((word, i) => (
        <span
          key={`${word.text}-${i}`}
          className={
            word.variant === 'outline'
              ? 'text-outline mr-[0.18em]'
              : word.variant === 'italic'
                ? 'font-serif text-[0.92em] font-normal normal-case italic tracking-normal text-white mr-[0.18em]'
                : word.variant === 'chrome'
                  ? 'chrome-type mr-[0.18em]'
                  : 'text-white mr-[0.18em]'
          }
        >
          {word.text}
        </span>
      ))}
    </h2>
  )

  if (layout === 'split') {
    return (
      <div className={`mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between ${className}`}>
        {overline ? (
          <p data-reveal className="text-[11px] uppercase tracking-[0.28em] text-white/40">
            {overline}
          </p>
        ) : (
          <span />
        )}
        <div data-reveal className="md:max-w-[70%] md:text-right">
          {heading}
        </div>
      </div>
    )
  }

  return (
    <div className={`mb-10 md:mb-14 ${className}`}>
      {overline && (
        <p data-reveal className="mb-4 text-[11px] uppercase tracking-[0.28em] text-white/40">
          {overline}
        </p>
      )}
      <div data-reveal>{heading}</div>
    </div>
  )
}
