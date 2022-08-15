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
  type: string,
  sort: string,
  index: string
  resources: string[]
  filter: QueryFilter;
  pagination: {
    offset,
    limit
  }
}
