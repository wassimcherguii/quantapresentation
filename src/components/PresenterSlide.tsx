import { useTranslation } from 'react-i18next'

/** Portrait: add your file at `public/presenter.jpg` (served as `/presenter.jpg`). */
const PRESENTER_IMAGE = '/presenter.jpg'

export function PresenterSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  return (
    <section
      className="slide slide--split"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide2.title')}
    >
      <div className="slide-split__media">
        <img
          className="slide-split__img"
          src={PRESENTER_IMAGE}
          alt={t('slide2.imageAlt')}
        />
      </div>
      <div className="slide-split__text">
        <h2 className="slide__title slide__title--sm slide-split__heading">{t('slide2.title')}</h2>
        <p className="slide-split__p">{t('slide2.p1')}</p>
        <p className="slide-split__p">{t('slide2.p2')}</p>
        <p className="slide-split__p">{t('slide2.p3')}</p>
        <p className="slide-split__p">{t('slide2.p4')}</p>
      </div>
    </section>
  )
}
