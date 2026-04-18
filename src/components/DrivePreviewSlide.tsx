import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

function requestContainerFullscreen(el: HTMLElement) {
  const w = el as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> }
  return (el.requestFullscreen?.() ?? w.webkitRequestFullscreen?.()) ?? Promise.resolve()
}

function exitContainerFullscreen() {
  const d = document as Document & { webkitExitFullscreen?: () => Promise<void> }
  return (document.exitFullscreen?.() ?? d.webkitExitFullscreen?.()) ?? Promise.resolve()
}

function getFullscreenElement(): Element | null {
  const d = document as Document & { webkitFullscreenElement?: Element | null }
  return document.fullscreenElement ?? d.webkitFullscreenElement ?? null
}

/** Mobile / touch UIs often lack usable Fullscreen API for arbitrary elements (notably iOS Safari). */
function usePreferImmersiveFullscreen() {
  const [prefer, setPrefer] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => {
      const narrow = mq.matches
      const apiMissing =
        typeof document.fullscreenEnabled === 'boolean' && !document.fullscreenEnabled
      setPrefer(narrow || apiMissing)
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return prefer
}

/** ScientificWriting shared folder on Google Drive (same as slide 3). */
const DRIVE_FOLDER_ID = '1MMxIFOKvA16agqteuqFFJr9_rOKxlhYp'

const FOLDER_URL = `https://drive.google.com/drive/folders/${DRIVE_FOLDER_ID}`

/** PDF file ID from the share link (…/file/d/FILE_ID/view). Empty string = embed folder instead. */
const DRIVE_PDF_FILE_ID = '1rTz1IwamWOeJ4w8o_ZxZO4i3IojuZP8l'

function embedSrc(): string {
  if (DRIVE_PDF_FILE_ID.trim()) {
    return `https://drive.google.com/file/d/${DRIVE_PDF_FILE_ID.trim()}/preview`
  }
  return `https://drive.google.com/embeddedfolderview?id=${DRIVE_FOLDER_ID}#list`
}

export function DrivePreviewSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')
  const src = embedSrc()
  const pdfId = DRIVE_PDF_FILE_ID.trim()
  const externalDriveUrl = pdfId
    ? `https://drive.google.com/file/d/${pdfId}/view`
    : FOLDER_URL

  const stageRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [immersive, setImmersive] = useState(false)
  const preferImmersive = usePreferImmersiveFullscreen()

  const isExpanded = isFullscreen || immersive

  useEffect(() => {
    const onChange = () => {
      const fs = getFullscreenElement()
      setIsFullscreen(fs === stageRef.current)
    }
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('webkitfullscreenchange', onChange as EventListener)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('webkitfullscreenchange', onChange as EventListener)
    }
  }, [])

  useEffect(() => {
    if (!immersive) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setImmersive(false)
        document.body.style.overflow = ''
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [immersive])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <section
      className="slide slide--drive-preview"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide4.title')}
    >
      <h2 className="slide__title slide__title--sm slide-drive-preview__title">{t('slide4.title')}</h2>
      <p className="slide-drive-preview__body">{t('slide4.body')}</p>

      <div
        ref={stageRef}
        className={`drive-preview-stage${immersive ? ' drive-preview-stage--immersive' : ''}`}
      >
        <div className="drive-preview-toolbar">
          <button
            type="button"
            className="drive-preview-fs-btn drive-preview-fs-btn--primary"
            onClick={() => {
              if (preferImmersive) {
                setImmersive(true)
                document.body.style.overflow = 'hidden'
                return
              }
              const el = stageRef.current
              if (!el) return
              void requestContainerFullscreen(el).catch(() => {
                setImmersive(true)
                document.body.style.overflow = 'hidden'
              })
            }}
            disabled={isExpanded}
            aria-label={t('slide4.enterFullscreen')}
          >
            {t('slide4.enterFullscreen')}
          </button>
          <button
            type="button"
            className="drive-preview-fs-btn"
            onClick={() => {
              if (immersive) {
                setImmersive(false)
                document.body.style.overflow = ''
                return
              }
              void exitContainerFullscreen()
            }}
            disabled={!isExpanded}
            aria-label={t('slide4.exitFullscreen')}
          >
            {t('slide4.exitFullscreen')}
          </button>
        </div>

        <div className="drive-embed-shell">
          <iframe
            className="drive-embed-frame"
            title={t('slide4.iframeTitle')}
            src={src}
            loading="lazy"
            allow="fullscreen"
          />
        </div>
      </div>

      <p className="slide-drive-preview__footer">
        <a
          className="slide-drive-preview__link"
          href={externalDriveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('slide4.openInDrive')}
        </a>
      </p>
    </section>
  )
}
