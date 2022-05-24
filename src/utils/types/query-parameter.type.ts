export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[]
  resourceType: string[]
  topics: string []
  countries: string []
  regions: string []
  tags: string[]
  pagination: {
    offset,
    limit
  }
}
