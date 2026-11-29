import type { MetadataRoute } from "next"

const BASE_URL = "https://www.riphahcollegedaska.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/programs",
    "/admissions",
    "/faculty",
    "/events",
    "/fee-structure",
    "/contact",
  ]

  const lastModified = new Date()

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }))
}
