import { useTranslation } from 'react-i18next'

/** Visual for what the workshop is about — add file at `public/workshop-about.jpg`. */
const WORKSHOP_IMAGE = '/workshop-about.jpg'

export function WorkshopTitleSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')
  const subtitle = t('slide1.subtitle').trim()

  return (
    <section
      className="slide slide--workshop-split"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide1.title')}
    >
      <div className="slide-split__media workshop-split__media">
        <img
          className="slide-split__img"
          src={WORKSHOP_IMAGE}
          alt={t('slide1.imageAlt')}
        />
      </div>

      <div className="workshop-split__column">
        <header className="workshop-hero">
          <h1 className="slide__title workshop-hero__title">
            <span className="workshop-hero__emoji" aria-hidden>
              🎓
            </span>{' '}
            {t('slide1.title')}
          </h1>
          {subtitle ? (
            <p className="workshop-hero__subtitle">
              <em>{subtitle}</em>
            </p>
          ) : null}
        </header>

        <hr className="slide__rule slide__rule--workshop" />

        <div className="workshop-meta">
          <p className="workshop-meta__item">
            <strong>{t('slide1.presentedByLabel')}</strong>
            <span>{t('slide1.presentedBy')}</span>
          </p>
          <p className="workshop-meta__item">
            <strong>{t('slide1.institutionLabel')}</strong>
            <span>{t('slide1.institution')}</span>
          </p>
          <p className="workshop-meta__item">
            <strong>{t('slide1.dateLabel')}</strong>
            <span>{t('slide1.date')}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
