export type QueryFilter = {
  name?: string;
  field_name?: string;
  value?: string;
  multi_value?: string[];
}

export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[]
  tag: number[]
  prefetch: boolean
  region?: number[]
  resource_type?: number[]
  story_type?: number[]
  topic?: number[]
  type: number[],
  sort: string,
  index: string
  resources: string[]
  filter: QueryFilter;
  pagination: {
    offset,
    limit
  }
}
