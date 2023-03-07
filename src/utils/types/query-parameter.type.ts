export type QueryFilter = {
  name?: string;
  field_name?: string;
  value?: string;
  multi_value?: string[];
  id?: number;
}

// @todo match the search slice. Delete this
export type QueryParameterType = {
  keywords?: string
  langcode: string
  offset: number
  category: string[]
  tag: number[]
  prefetch: boolean
  reset: any
  loading: boolean
  region?: number[]
  resource_type?: number[]
  story_type?: number[]
  topic?: number[]
  type: string;
  sort: string;
  index: string;
  resources: string[];
  filter: QueryFilter;
  pagination: {
    offset,
    limit
  }
}
