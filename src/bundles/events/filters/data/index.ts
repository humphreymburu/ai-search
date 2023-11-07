//import event_type { QueryFilter } from "@unep/utils/types/query-parameter";
import type { QueryFilter } from "@unep/utils/types/query-parameter.type";
/**
 * every filter can only work with a limited set of fields. these are determined here.
 *
 * switching between filters will reset the fields to this default set + the fields supported by the filter
 */
export const BaseFieldPicks = [
  "keywords",
  "page",
  "langcode",
  "sort_by",
  "sort_order",
  "filter_by",
];

// add events page filter
export const eventTypeFilter: QueryFilter[] = [
  {
    name: "All",
  },
  {
    name: "Conference",
    fields: [
      {
        field_name: "event_type",
        value: ["170"],
      },
    ],
  },
  {
    name: "Online event",
    fields: [
      {
        field_name: "event_type",
        value: ["491"],
      },
    ],
  },
  {
    name: "Publication Launch",
    fields: [
      {
        field_name: "event_type",
        value: ["167"],
      },
    ],
  },
  {
    name: "Press Conference",
    fields: [
      {
        field_name: "event_type",
        value: ["166"],
      },
    ],
  },
  {
    name: "Summit",
    fields: [
      {
        field_name: "event_type",
        value: ["168"],
      },
    ],
  },
  {
    name: "Symposium",
    fields: [
      {
        field_name: "event_type",
        value: ["169"],
      },
    ],
  },
  {
    name: "UNEP Event",
    fields: [
      {
        field_name: "event_type",
        value: ["165"],
      },
    ],
  },
  {
    name: "UN Day",
    fields: [
      {
        field_name: "event_type",
        value: ["163"],
      },
    ],
  },
  {
    name: "Webinar",
    fields: [
      {
        field_name: "event_type",
        value: ["485"],
      },
    ],
  },
  {
    name: "Working Group",
    fields: [
      {
        field_name: "event_type",
        value: ["511"],
      },
    ],
  },
  {
    name: "Workshop",
    fields: [
      {
        field_name: "event_type",
        value: ["171"],
      },
    ],
  },
  {
    name: "Working Group Meeting",
    fields: [
      {
        field_name: "event_type",
        value: ["384"],
      },
    ],
  },
  {
    name: "Award",
    fields: [
      {
        field_name: "event_type",
        value: ["172"],
      },
    ],
  },
  {
    name: "Campaign",
    fields: [
      {
        field_name: "event_type",
        value: ["164"],
      },
    ],
  },
];

export const regionFilter: QueryFilter[] = [
  {
    name: "Asia and the Pacific",
    fields: [
      {
        field_name: "region",
        value: ["62"],
      },
    ],
  },
  {
    name: "Europe",
    fields: [
      {
        field_name: "region",
        value: ["63"],
      },
    ],
  },
  {
    name: "Latin America and the Caribbean",
    fields: [
      {
        field_name: "region",
        value: ["64"],
      },
    ],
  },
  {
    name: "North America",
    fields: [
      {
        field_name: "region",
        value: ["65"],
      },
    ],
  },
  {
    name: "West Asia",
    fields: [
      {
        field_name: "region",
        value: ["66"],
      },
    ],
  },
  {
    name: "Global",
    fields: [
      {
        field_name: "region",
        value: ["371"],
      },
    ],
  },
];
