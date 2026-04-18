import { useTranslation } from 'react-i18next'

/** Slide 9 only — keeps `team-collaboration.jpg` free for other slides */
const TEAM_IMAGE = '/slide9-collaboration-visual.jpg'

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

export function TeamCollaborationSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const rolesBullets = asBullets(t('slide9.rolesBullets', { returnObjects: true }))
  const collabBullets = asBullets(t('slide9.collabBullets', { returnObjects: true }))
  const timeBullets = asBullets(t('slide9.timeBullets', { returnObjects: true }))
  const supervisorBullets = asBullets(t('slide9.supervisorBullets', { returnObjects: true }))

  return (
    <section
      className="slide slide--split slide--team-collab"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide9.title')}
    >
      <div className="slide-split__media slide-team__media">
        <img
          className="slide-split__img slide-team__img"
          src={TEAM_IMAGE}
          alt={t('slide9.imageAlt')}
        />
      </div>
      <div className="slide-split__text slide-team__text">
        <h2 className="slide__title slide__title--sm slide-team__title">{t('slide9.title')}</h2>
        <p className="slide-team__intro">{t('slide9.intro')}</p>

        <h3 className="slide-team__h3">{t('slide9.rolesHeading')}</h3>
        <BulletList items={rolesBullets} className="slide__bullets slide-team__list" />

        <h3 className="slide-team__h3">{t('slide9.collabHeading')}</h3>
        <BulletList items={collabBullets} className="slide__bullets slide-team__list" />

        <h3 className="slide-team__h3">{t('slide9.timeHeading')}</h3>
        <BulletList items={timeBullets} className="slide__bullets slide-team__list" />

        <h3 className="slide-team__h3">{t('slide9.supervisorHeading')}</h3>
        <BulletList items={supervisorBullets} className="slide__bullets slide-team__list" />

        <p className="slide-team__closing">
          {t('slide9.closingBefore')}
          <strong>{t('slide9.closingEmphasis')}</strong>
        </p>
      </div>
    </section>
  )
}
