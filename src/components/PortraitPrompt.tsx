import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { tryLockLandscape, usePresentationMedia } from '../hooks/usePresentationMedia'

const DISMISS_KEY = 'presentation-portrait-dismiss'

export function PortraitPrompt() {
  const { t } = useTranslation()
  const { isPortraitNarrow } = usePresentationMedia()
  const [dismissed, setDismissed] = useState(() =>
    typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(DISMISS_KEY) === '1' : false,
  )

  useEffect(() => {
    if (!isPortraitNarrow) {
      sessionStorage.removeItem(DISMISS_KEY)
      setDismissed(false)
    }
  }, [isPortraitNarrow])

  if (!isPortraitNarrow || dismissed) return null

  return (
    <div className="portrait-gate" role="dialog" aria-modal="true" aria-labelledby="portrait-title">
      <div className="portrait-gate__panel">
        <p className="portrait-gate__icon" aria-hidden>
          ↔
        </p>
        <h2 id="portrait-title" className="portrait-gate__title">
          {t('ui.rotateTitle')}
        </h2>
        <p className="portrait-gate__body">{t('ui.rotateBody')}</p>
        <div className="portrait-gate__actions">
          <button
            type="button"
            className="portrait-gate__btn portrait-gate__btn--primary"
            onClick={() => {
              void tryLockLandscape()
            }}
          >
            {t('ui.lockLandscape')}
          </button>
          <button
            type="button"
            className="portrait-gate__btn"
            onClick={() => {
              sessionStorage.setItem(DISMISS_KEY, '1')
              setDismissed(true)
            }}
          >
            {t('ui.continue')}
          </button>
        </div>
      </div>
    </div>
  )
}
