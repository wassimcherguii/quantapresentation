import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

const CONFETTI_COUNT = 36

type BulletItem =
  | { plain: string }
  | { before: string; emphasis: string; after?: string }

function asBullets(v: unknown): BulletItem[] {
  return Array.isArray(v) ? (v as BulletItem[]) : []
}

function BulletList({ items, className }: { items: BulletItem[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li key={i}>
          {'plain' in item ? (
            item.plain
          ) : (
            <>
              {item.before}
              <strong>{item.emphasis}</strong>
              {item.after ?? ''}
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

export function ConclusionSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const bullets = asBullets(t('slide16.bullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--conclusion"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide16.title')}
    >
      <div className="slide-conclusion__confetti" aria-hidden>
        {Array.from({ length: CONFETTI_COUNT }, (_, i) => {
          const left = 2 + ((i * 17.3) % 96)
          const delay = ((i * 0.11) % 2.8).toFixed(2)
          const duration = (2.6 + (i % 7) * 0.35).toFixed(2)
          const drift = -30 + (i * 13) % 60
          const hue = (i * 41) % 360
          const round = i % 3 === 0
          return (
            <span
              key={i}
              className={`slide-conclusion__confetti-piece${round ? ' slide-conclusion__confetti-piece--round' : ''}`}
              style={
                {
                  left: `${left}%`,
                  animationDelay: `${delay}s`,
                  animationDuration: `${duration}s`,
                  '--drift': `${drift}px`,
                  '--hue': `${hue}`,
                } as CSSProperties
              }
            />
          )
        })}
      </div>

      <div className="slide-conclusion__content">
        <h2 className="slide__title slide__title--sm slide-conclusion__title">{t('slide16.title')}</h2>

        <p className="slide-conclusion__intro">{t('slide16.intro')}</p>

        <BulletList items={bullets} className="slide__bullets slide-conclusion__list" />

        <p className="slide-conclusion__closing">
          {t('slide16.closingBefore')}
          <strong>{t('slide16.closingEmphasis')}</strong>
        </p>
      </div>
    </section>
  )
}
