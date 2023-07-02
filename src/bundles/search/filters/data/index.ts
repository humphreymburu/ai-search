import type { QueryFilter } from "@unep/utils/types/query-parameter.type";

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
        value: [408],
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
        value: [429],
      },
    ],
  },
  {
    name: "Events",
    fields: [
      {
        field_name: "type",
        value: ["event_item"],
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
        value: [59],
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
];
