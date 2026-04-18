import { useTranslation } from 'react-i18next'

/** Abstract visual continuation of slide 5 — add file at `public/abstract-slide.jpg`. */
const ABSTRACT_IMAGE = '/abstract-slide.jpg'

export function AbstractContinuationSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  return (
    <section
      className="slide slide--abstract-visual"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide6.title')}
    >
      <p className="slide__kicker">{t('slide6.kicker')}</p>
      <h2 className="slide__title slide__title--sm slide-abstract__title">{t('slide6.title')}</h2>

      <div className="slide-abstract__frame">
        <img
          className="slide-abstract__img"
          src={ABSTRACT_IMAGE}
          alt={t('slide6.imageAlt')}
        />
      </div>
    </section>
  )
}
