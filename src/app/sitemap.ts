import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://hideakiito77.github.io/my-site/',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    // 他にページがあればここに追加
  ]
}