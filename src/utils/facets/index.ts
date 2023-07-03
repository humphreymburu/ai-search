function processTopics(): any[] {
  return [];
}

function processTags(): any[] {
  return [];
}

function processCountries(): any[] {
  return [];
}

function processRegions(): any[] {
  return [];
}

export const availableReportTypes = [
  {
    name: "Publication",
    type: "Publication",
  },
  {
    name: "Report",
    type: "Report",
  },
  /** 
  {
    name: 'Factsheet',
    type: 'Fact Sheet'
  },
  */
];

export const availableStoryTypes = [
  {
    name: "press_release",
    type: "Press Release",
  },
];

export const availablePostTypes = [
  {
    name: "Story",
    type: "Story",
    types: [],
  },
  {
    name: "Statements",
    type: "Statements",
    types: [],
  },
  {
    name: "Speech",
    type: "Speech",
    types: [],
  },
  {
    name: "Event",
    type: "Event",
    types: ["event_item"],
  },
  {
    name: "Video",
    type: "Video",
    types: [],
  },
];

export const availableCategories = [
  {
    name: "Event",
    types: ["event_item"],
    subtypes: ["Agenda", "Report", "Flagship Report", "Publication"],
  },
];

export default function ProcessFacets() {
  return {
    topics: processTopics(),
    tags: processTags(),
    countries: processCountries(),
    regions: processRegions(),
  };
}
