import { useTranslation } from 'react-i18next'

function asLinkRows(v: unknown): { name: string; href: string }[] {
  return Array.isArray(v) ? (v as { name: string; href: string }[]) : []
}

function asStringList(v: unknown): string[] {
  return Array.isArray(v) ? (v as string[]) : []
}

export function SourcesSlide() {
  const { t, i18n } = useTranslation()
  const rtl = i18n.language.startsWith('ar')

  const platforms = asLinkRows(t('slide7.platforms', { returnObjects: true }))
  const articles = asLinkRows(t('slide7.articles', { returnObjects: true }))
  const notes = asStringList(t('slide7.notes', { returnObjects: true }))

  return (
    <section
      className="slide slide--sources"
      lang={i18n.language}
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={t('slide7.title')}
    >
      <h2 className="slide__title slide__title--sm slide-sources__title">{t('slide7.title')}</h2>

      <p className="slide-sources__intro">{t('slide7.intro')}</p>

      <h3 className="slide-sources__h3">{t('slide7.platformsHeading')}</h3>
      <ul className="slide-sources__list">
        {platforms.map((p) => (
          <li key={p.href}>
            <a
              className="slide-sources__link"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.name}
            </a>
          </li>
        ))}
      </ul>

      {articles.length > 0 ? (
        <>
          <h3 className="slide-sources__h3">{t('slide7.articlesHeading')}</h3>
          <ul className="slide-sources__list">
            {articles.map((p) => (
              <li key={p.href}>
                <a
                  className="slide-sources__link"
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <h3 className="slide-sources__h3">{t('slide7.noteHeading')}</h3>
      <ul className="slide__bullets slide-sources__notes">
        {notes.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <p className="slide-sources__closing">{t('slide7.closing')}</p>
    </section>
  )
}
