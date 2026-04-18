import { useTranslation } from 'react-i18next'

export function DefenseObjectiveSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  return (
    <section
      className="slide slide--objective"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide5.title')}
    >
      <h2 className="slide__title slide__title--sm slide-objective__title">{t('slide5.title')}</h2>

      <p className="slide-objective__p">{t('slide5.intro')}</p>

      <p className="slide-objective__lead">{t('slide5.aimLead')}</p>
      <ul className="slide__bullets slide-objective__list">
        <li>{t('slide5.b1')}</li>
        <li>{t('slide5.b2')}</li>
        <li>{t('slide5.b3')}</li>
        <li>{t('slide5.b4')}</li>
      </ul>

      <p className="slide-objective__phase">{t('slide5.phaseLead')}</p>
      <ul className="slide__bullets slide-objective__list">
        <li>{t('slide5.b5')}</li>
        <li>{t('slide5.b6')}</li>
      </ul>

      <p className="slide-objective__closing">{t('slide5.closing')}</p>
    </section>
  )
}
