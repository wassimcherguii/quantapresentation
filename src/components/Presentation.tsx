import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FloatingControls } from './FloatingControls'
import { PortraitPrompt } from './PortraitPrompt'
import { PresenterSlide } from './PresenterSlide'
import {
  AbstractCompareSlide1,
  AbstractCompareSlide2,
  AbstractCompareSlide3,
} from './AbstractCompareSlides'
import { AbstractContinuationSlide } from './AbstractContinuationSlide'
import { DefenseObjectiveSlide } from './DefenseObjectiveSlide'
import { DrivePreviewSlide } from './DrivePreviewSlide'
import { ResourcesSlide } from './ResourcesSlide'
import { SourcesSlide } from './SourcesSlide'
import { TeamCollaborationSlide } from './TeamCollaborationSlide'
import { ThesisStructureSlide } from './ThesisStructureSlide'
import { WordLatexSlide } from './WordLatexSlide'
import { CitingProperlySlide } from './CitingProperlySlide'
import { ConclusionSlide } from './ConclusionSlide'
import { LearningExcelLatexSlide } from './LearningExcelLatexSlide'
import { WorkshopTitleSlide } from './WorkshopTitleSlide'

const SLIDE_COUNT = 16

function isRtl() {
  return typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
}

export function Presentation() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const touch = useRef<{ x: number | null }>({ x: null })

  const go = useCallback((dir: -1 | 1) => {
    setIndex((i) => Math.min(SLIDE_COUNT - 1, Math.max(0, i + dir)))
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const rtl = isRtl()
      if (e.key === ' ') {
        e.preventDefault()
        go(1)
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        go(rtl ? -1 : 1)
        return
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        go(rtl ? 1 : -1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const onTouchStart = (e: React.TouchEvent) => {
    touch.current.x = e.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current.x
    const end = e.changedTouches[0]?.clientX
    touch.current.x = null
    if (start == null || end == null) return
    const dx = end - start
    if (Math.abs(dx) < 56) return
    const rtl = isRtl()
    if (rtl) {
      if (dx < 0) go(-1)
      else go(1)
    } else {
      if (dx < 0) go(1)
      else go(-1)
    }
  }

  return (
    <div className="deck">
      <div className="deck__bg" aria-hidden />
      <PortraitPrompt />
      <FloatingControls />

      <main
        className="deck__main"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="deck__slide-wrap">
          {index === 0 ? <WorkshopTitleSlide /> : null}

          {index === 1 ? <PresenterSlide /> : null}

          {index === 2 ? <ResourcesSlide /> : null}

          {index === 3 ? <DrivePreviewSlide /> : null}

          {index === 4 ? <DefenseObjectiveSlide /> : null}

          {index === 5 ? <AbstractContinuationSlide /> : null}

          {index === 6 ? <SourcesSlide /> : null}

          {index === 7 ? <WordLatexSlide /> : null}

          {index === 8 ? <TeamCollaborationSlide /> : null}

          {index === 9 ? <ThesisStructureSlide /> : null}

          {index === 10 ? <AbstractCompareSlide1 /> : null}

          {index === 11 ? <AbstractCompareSlide2 /> : null}

          {index === 12 ? <AbstractCompareSlide3 /> : null}

          {index === 13 ? <LearningExcelLatexSlide /> : null}

          {index === 14 ? <CitingProperlySlide /> : null}

          {index === 15 ? <ConclusionSlide /> : null}
        </div>

        <nav className="deck__nav" aria-label="Slides">
          <button
            type="button"
            className="deck__arrow"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label={t('ui.prev')}
          >
            ‹
          </button>
          <p className="deck__counter">
            {t('ui.slideLabel')} {index + 1} {t('ui.of')} {SLIDE_COUNT}
          </p>
          <button
            type="button"
            className="deck__arrow"
            onClick={() => go(1)}
            disabled={index >= SLIDE_COUNT - 1}
            aria-label={t('ui.next')}
          >
            ›
          </button>
        </nav>
      </main>
    </div>
  )
}
