export type QueryFilterField = {
  field_name: string;
  value: string[] | number[];
};

export type QueryFilter = {
  name: string;
  fields?: QueryFilterField[];
};

// @todo match the search slice. Delete this
export type QueryParameterType = {
  keywords?: string;
  langcode: string;
  ai: string;
  offset: number;
  category: string[];
  tag: number[];
  prefetch: boolean;
  reset: any;
  loading: boolean;
  region?: number[];
  resource_type?: number[];
  story_type?: number[];
  event_type?: number[];
  topic?: number[];
  type: string;
  sort: string;
  index: string;
  resources: string[];
  filter: QueryFilter;
  pagination: {
    offset;
    limit;
  };
};
