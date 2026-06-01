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
  "mode",
  "ai",
];

export const sidebarFilters: QueryFilter[] = [
  {
    name: "All",
  },
  {
    name: "Publications",
    fields: [
      {
        field_name: "type",
        value: ["resource", "report_flagship", "technical_highlight"],
      },
    ],
  },
  {
    name: "Speeches",
    fields: [
      {
        field_name: "type",
        value: ["article"],
      },
      {
        field_name: "story_type",
        value: ["408"],
      },
    ],
  },
  {
    name: "Press Releases",
    fields: [
      {
        field_name: "type",
        value: ["press_release"],
      },
    ],
  },
  {
    name: "Stories",
    fields: [
      {
        field_name: "type",
        value: ["article"],
      },
      {
        field_name: "story_type",
        value: ["55"],
      },
    ],
  },
  {
    name: "Statements",
    fields: [
      {
        field_name: "type",
        value: ["article"],
      },
      {
        field_name: "story_type",
        value: ["429"],
      },
    ],
  },
  {
    name: "Events",
    fields: [
      {
        field_name: "type",
        value: ["event_item", "events"],
      },
    ],
  },
  {
    name: "Videos",
    fields: [
      {
        field_name: "type",
        value: ["article"],
      },
      {
        field_name: "story_type",
        value: ["59"],
      },
    ],
  },
  {
    name: "Technical Highlights",
    fields: [
      {
        field_name: "type",
        value: ["technical_highlight"],
      },
    ],
  },
  {
    name: "Topics",
    fields: [
      {
        field_name: "type",
        value: [
          "landing_page",
          "our_work",
          "regional_program_activity_work",
          "page",
          "feature_portal",
          "stub_content",
        ],
      },
    ],
  },
];
