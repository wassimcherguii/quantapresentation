import { useTranslation } from 'react-i18next'

const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1MMxIFOKvA16agqteuqFFJr9_rOKxlhYp?usp=sharing'

export function ResourcesSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  return (
    <section
      className="slide slide--resources"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide3.title')}
    >
      <h2 className="slide__title slide__title--sm slide-resources__title">{t('slide3.title')}</h2>
      <p className="slide-resources__body">{t('slide3.body')}</p>
      <div className="slide-resources__cta-wrap">
        <a
          className="drive-cta"
          href={DRIVE_FOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="drive-cta__icon" aria-hidden>
            📂
          </span>
          <span className="drive-cta__text">{t('slide3.cta')}</span>
          <span className="drive-cta__hint">{t('slide3.ctaHint')}</span>
        </a>
      </div>
    </section>
  )
}
