export interface DspaceResources {
  dspace_resources: dspace_ga[];
}

type dspace_ga = {
  ga_v3_all_downloads: number;
  ga_v3_publication_pageviews: number;
};

export type WidgetType = {
  pageviews: number;
  downloads: number;
};
