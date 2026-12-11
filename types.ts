// Base Cosmic object interface. Extend this when you add object types to your bucket.
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, unknown>
  type: string
  created_at: string
  modified_at: string
}

// Generic API response shape
export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit: number
  skip: number
}

// Image metafield shape
export interface CosmicImage {
  url: string
  imgix_url: string
}