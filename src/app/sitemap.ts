import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3004'

  // 目前是单页应用，使用锚点代表主要区域
  const routes = ['/', '/#symbols', '/#favorites', '/#guide', '/#faq']

  const now = new Date()

  return routes.map((path, index) => ({
    url: siteUrl + path,
    lastModified: now,
    changeFrequency: index <= 1 ? 'weekly' : 'monthly',
    priority: index === 0 ? 1 : index === 1 ? 0.9 : 0.6,
  }))
}