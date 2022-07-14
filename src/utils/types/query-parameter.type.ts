export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[]
  resourceType: string[]
  topics: string []
  title: string []
  reportType: string[]
  storyType: string[]
  postType: string[]
  type: string,
  index: string
  resources: string[]
  countries: string []
  regions: string []
  tags: string[]
  pagination: {
    offset,
    limit
  }
}
