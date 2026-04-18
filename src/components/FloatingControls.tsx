import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function FloatingControls() {
  const { t, i18n } = useTranslation()
  const [langOpen, setLangOpen] = useState(false)

  const active = (code: string) => i18n.language.startsWith(code)

  return (
    <div className="float-dock" aria-label={t('ui.language')}>
      <div className="float-lang">
        <button
          type="button"
          className="float-fab"
          onClick={() => setLangOpen((v) => !v)}
          aria-expanded={langOpen}
          aria-haspopup="listbox"
          title={t('ui.language')}
        >
          <span className="float-fab__glyph" aria-hidden>
            Aあ
          </span>
          <span className="float-fab__label">{t('ui.language')}</span>
        </button>
        {langOpen ? (
          <ul className="float-lang__menu" role="listbox">
            <li>
              <button
                type="button"
                className={active('en') ? 'is-active' : ''}
                onClick={() => {
                  void i18n.changeLanguage('en')
                  setLangOpen(false)
                }}
              >
                {t('ui.en')}
              </button>
            </li>
            <li>
              <button
                type="button"
                className={active('fr') ? 'is-active' : ''}
                onClick={() => {
                  void i18n.changeLanguage('fr')
                  setLangOpen(false)
                }}
              >
                {t('ui.fr')}
              </button>
            </li>
            <li>
              <button
                type="button"
                className={active('ar') ? 'is-active' : ''}
                onClick={() => {
                  void i18n.changeLanguage('ar')
                  setLangOpen(false)
                }}
              >
                {t('ui.ar')}
              </button>
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  )
}
