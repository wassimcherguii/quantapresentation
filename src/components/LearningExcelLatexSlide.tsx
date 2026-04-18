import { useTranslation } from 'react-i18next'

type BulletItem =
  | { plain: string }
  | { before: string; emphasis: string; after?: string }

function asBullets(v: unknown): BulletItem[] {
  return Array.isArray(v) ? (v as BulletItem[]) : []
}

function asStringList(v: unknown): string[] {
  return Array.isArray(v) ? (v as string[]) : []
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

export function LearningExcelLatexSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const realityBullets = asBullets(t('slide14.realityBullets', { returnObjects: true }))
  const importantBullets = asStringList(t('slide14.importantBullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--learning-tools"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide14.title')}
    >
      <h2 className="slide__title slide__title--sm slide-learning__title">{t('slide14.title')}</h2>

      <p className="slide-learning__intro">
        {t('slide14.introBefore')}
        <strong>{t('slide14.introEmphasis1')}</strong>
        {t('slide14.introBetween')}
        <strong>{t('slide14.introEmphasis2')}</strong>
        {t('slide14.introAfter')}
      </p>

      <h3 className="slide-learning__h3">{t('slide14.realityHeading')}</h3>
      <BulletList items={realityBullets} className="slide__bullets slide-learning__list" />

      <h3 className="slide-learning__h3">{t('slide14.importantHeading')}</h3>
      <ul className="slide__bullets slide-learning__list">
        {importantBullets.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <p className="slide-learning__closing">
        {t('slide14.closingBefore')}
        <strong>{t('slide14.closingEmphasis')}</strong>
        {t('slide14.closingAfter')}
      </p>
    </section>
  )
}
