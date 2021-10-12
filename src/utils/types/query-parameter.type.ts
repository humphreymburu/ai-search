export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[]
  pagination: {
    offset,
    limit
  }
}
