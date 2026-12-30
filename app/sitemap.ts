import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic';


function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.joelvutsumbwa.com'

  try {
    const posts = await prisma.post.findMany({ 
      where: { published: true }, 
      select: { slug: true, updatedAt: true } 
    })
    const projects = await prisma.project.findMany({ 
      where: { published: true }, 
      select: { slug: true, updatedAt: true } 
    })

    const postUrls = posts.map((post) => ({
      url: escapeXml(`${baseUrl}/blog/${post.slug}`),
      lastModified: post.updatedAt,
    }))

    const projectUrls = projects.map((project) => ({
      url: escapeXml(`${baseUrl}/projects/${project.slug}`),
      lastModified: project.updatedAt,
    }))

    return [
      { url: escapeXml(baseUrl), lastModified: new Date() },
      { url: escapeXml(`${baseUrl}/about`), lastModified: new Date() },
      { url: escapeXml(`${baseUrl}/blog`), lastModified: new Date() },
      ...postUrls,
      ...projectUrls,
    ]
  } catch (error) {
    console.error("Erreur génération sitemap (fallback vide):", error)
    // Si la base est injoignable (ex: pendant le build), on renvoie un sitemap minimal
    return [
      { url: escapeXml(baseUrl), lastModified: new Date() },
      { url: escapeXml(`${baseUrl}/about`), lastModified: new Date() },
      { url: escapeXml(`${baseUrl}/blog`), lastModified: new Date() },
    ]
  }
}