export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[]
  resourceType: string[]
  topics: string []
  title: string []
  countries: string []
  regions: string []
  tags: string[]
  pagination: {
    offset,
    limit
  }
}
