type ResourceType = {
  id: number;
  name: string;
  url: string;
};

type PublicationType = {
  id: number;
  name: string;
  url: string;
};

type Image = {
  url: string;
  image_credit: string;
};

export type Node = {
  title: string;
  name: string;
  publication_date: string;
  event_start_date: string;
  event_end_date: string;
  synopsis: string;
  body: string;
  biography: string;
  resource_type?: ResourceType;
  story_type?: ResourceType;
  event_type?: ResourceType;
  publication_type: PublicationType;
  postType?: ResourceType;
  type: string;
  pageSize: number;
  billboard_image?: Image;
  profile_picture?: Image;
  path: string;
  resource_cover_image?: Image;
  promo_image?: string;
  available_translations_links: string;
  nid: number;
  include_profile?: boolean;
  type_event: string;
  site_name: string;
};

export type Result = {
  _index: string;
  _id: string;
  _score: number;
  _source: Node;
};

export type AggregationBucket = {
  key: string;
  doc_count: number;
};

export type Resource = {
  _index: string;
  _id: string;
  _score: number;
  _source: Node;
};
