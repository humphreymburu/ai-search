function processTopics(): any[]{
  return [];
}

function processTags(): any[]{
  return [];
}

function processCountries(): any[]{
  return [];
}

function processRegions(): any[]{
  return []
}

export const availableReportTypes = [
  {
  name: 'Report',
  type: 'Reports'
  },
  {
    name: 'Factsheet',
    type: 'Fact Sheets'
  },
  {
  name: 'Publication',
    type: 'Publications'
  },
]

export const availableStoryTypes = [
  {
    name: 'article',
    type: 'News and stories'
  },
  {
    name: 'press_release',
    type: 'Press Release'
  }
]


export const availableCategories = [
  {
    name: 'Event Resources',
    types: ['event_item'],
    subtypes: ['Agenda', 'Report', 'Flagship Report', 'Publication']
  }
];


export default function ProcessFacets() {
  return {
    topics: processTopics(),
    tags: processTags(),
    countries: processCountries(),
    regions: processRegions(),
  }
}
