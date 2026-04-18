import { useTranslation } from 'react-i18next'

function asStringList(v: unknown): string[] {
  return Array.isArray(v) ? (v as string[]) : []
}

function asConclusionItems(v: unknown): { prefix: string; emphasis: string }[] {
  return Array.isArray(v) ? (v as { prefix: string; emphasis: string }[]) : []
}

export function WordLatexSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const wordBullets = asStringList(t('slide8.wordBullets', { returnObjects: true }))
  const latexBullets = asStringList(t('slide8.latexBullets', { returnObjects: true }))
  const conclusionItems = asConclusionItems(t('slide8.conclusionItems', { returnObjects: true }))

  return (
    <section
      className="slide slide--word-latex"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide8.title')}
    >
      <h2 className="slide__title slide__title--sm slide-word-latex__title">{t('slide8.title')}</h2>

      <h3 className="slide-word-latex__h3">{t('slide8.wordHeading')}</h3>
      <ul className="slide__bullets slide-word-latex__list">
        {wordBullets.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h3 className="slide-word-latex__h3">{t('slide8.latexHeading')}</h3>
      <ul className="slide__bullets slide-word-latex__list">
        {latexBullets.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h3 className="slide-word-latex__h3">{t('slide8.conclusionHeading')}</h3>
      <ul className="slide__bullets slide-word-latex__conclusion">
        {conclusionItems.map((item, i) => (
          <li key={i}>
            {item.prefix}
            <strong>{item.emphasis}</strong>
          </li>
        ))}
      </ul>

      <p className="slide-word-latex__closing">{t('slide8.closing')}</p>
    </section>
  )
}
