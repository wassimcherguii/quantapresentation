import { useTranslation } from 'react-i18next'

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

function useAbstractCompareSection() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')
  return { t, rtl, lang: i18n.language }
}

/** Slide 1/3 — bad abstract + problems */
export function AbstractCompareSlide1() {
  const { t, rtl, lang } = useAbstractCompareSection()
  const problems = asBullets(t('slide11.problemsBullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--abstract-compare"
      lang={lang}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide11.title')}
    >
      <h2 className="slide__title slide__title--sm abstract-compare__title">{t('slide11.title')}</h2>

      <h3 className="abstract-compare__h3 abstract-compare__h3--bad">{t('slide11.badHeading')}</h3>
      <p className="abstract-compare__sample abstract-compare__sample--bad">{t('slide11.badBody')}</p>

      <h3 className="abstract-compare__h3 abstract-compare__h3--problems">{t('slide11.problemsHeading')}</h3>
      <BulletList items={problems} className="slide__bullets abstract-compare__list abstract-compare__list--problems" />
    </section>
  )
}

/** Slide 2/3 — good abstract sample */
export function AbstractCompareSlide2() {
  const { t, rtl, lang } = useAbstractCompareSection()

  return (
    <section
      className="slide slide--abstract-compare"
      lang={lang}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide12.title')}
    >
      <h2 className="slide__title slide__title--sm abstract-compare__title">{t('slide12.title')}</h2>

      <h3 className="abstract-compare__h3 abstract-compare__h3--good">{t('slide12.goodHeading')}</h3>
      <p className="abstract-compare__sample abstract-compare__sample--good">{t('slide12.goodBody')}</p>
    </section>
  )
}

/** Slide 3/3 — strengths */
export function AbstractCompareSlide3() {
  const { t, rtl, lang } = useAbstractCompareSection()
  const strengths = asBullets(t('slide13.strengthsBullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--abstract-compare"
      lang={lang}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide13.title')}
    >
      <h2 className="slide__title slide__title--sm abstract-compare__title">{t('slide13.title')}</h2>

      <h3 className="abstract-compare__h3 abstract-compare__h3--strengths">{t('slide13.strengthsHeading')}</h3>
      <BulletList items={strengths} className="slide__bullets abstract-compare__list abstract-compare__list--strengths" />
    </section>
  )
}
