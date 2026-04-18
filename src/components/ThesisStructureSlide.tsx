import { useTranslation } from 'react-i18next'

type LabelTail = { emphasis: string; tail: string }

function asLabelTails(v: unknown): LabelTail[] {
  return Array.isArray(v) ? (v as LabelTail[]) : []
}

function LabelTailList({ items, className }: { items: LabelTail[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((row, i) => (
        <li key={i}>
          <strong>{row.emphasis}</strong>
          <span className="slide-thesis__arrow" aria-hidden>
            {' '}
            →{' '}
          </span>
          {row.tail}
        </li>
      ))}
    </ul>
  )
}

export function ThesisStructureSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const main = asLabelTails(t('slide10.mainBullets', { returnObjects: true }))
  const scientific = asLabelTails(t('slide10.scientificBullets', { returnObjects: true }))
  const additional = asLabelTails(t('slide10.additionalBullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--thesis-structure"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide10.title')}
    >
      <h2 className="slide__title slide__title--sm slide-thesis__title">{t('slide10.title')}</h2>
      <p className="slide-thesis__intro">{t('slide10.intro')}</p>

      <h3 className="slide-thesis__h3">{t('slide10.mainHeading')}</h3>
      <LabelTailList items={main} className="slide__bullets slide-thesis__list" />

      <h3 className="slide-thesis__h3">{t('slide10.scientificHeading')}</h3>
      <LabelTailList items={scientific} className="slide__bullets slide-thesis__list" />

      <h3 className="slide-thesis__h3">{t('slide10.additionalHeading')}</h3>
      <LabelTailList items={additional} className="slide__bullets slide-thesis__list" />

      <p className="slide-thesis__closing">
        {t('slide10.closingBefore')}
        <strong>{t('slide10.closingEmphasis')}</strong>
      </p>
    </section>
  )
}
