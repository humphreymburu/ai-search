export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[],
  resourceType: string[]
  topics: string []
  pagination: {
    offset,
    limit
  }
}
