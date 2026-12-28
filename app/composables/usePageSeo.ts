import { association } from '~/data/association'

export function usePageSeo(page: 'home' | 'easy' | 'privacy') {
  const { t } = useI18n()
  const site = useSiteConfig()
  const title = () => t(`seo.${page}.title`)
  const description = () => t(`seo.${page}.description`)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogSiteName: association.name,
    ogImage: `${site.url}/images/partage.png`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: association.name,
    twitterCard: 'summary_large_image',
  })
}
