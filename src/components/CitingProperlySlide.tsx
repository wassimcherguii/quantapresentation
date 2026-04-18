import { useTranslation } from 'react-i18next'

function asStringList(v: unknown): string[] {
  return Array.isArray(v) ? (v as string[]) : []
}

export function CitingProperlySlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const inTextBullets = asStringList(t('slide15.inTextBullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--citing"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide15.title')}
    >
      <h2 className="slide__title slide__title--sm slide-citing__title">{t('slide15.title')}</h2>

      <h3 className="slide-citing__h3">{t('slide15.inTextHeading')}</h3>
      <ul className="slide__bullets slide-citing__list">
        {inTextBullets.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
      <p className="slide-citing__tip">
        {t('slide15.inTextTipBefore')}
        <strong>{t('slide15.inTextTipEmphasis')}</strong>
      </p>

      <h3 className="slide-citing__h3">{t('slide15.refHeading')}</h3>
      <p className="slide-citing__ref-example">
        {t('slide15.refExampleLead')}
        <em>{t('slide15.refExampleTitle')}</em>
        {t('slide15.refExampleTail')}
      </p>
      <p className="slide-citing__format-label">{t('slide15.formatLabel')}</p>
      <p className="slide-citing__format-pattern">
        <strong>{t('slide15.formatPattern')}</strong>
      </p>
    </section>
  )
}
