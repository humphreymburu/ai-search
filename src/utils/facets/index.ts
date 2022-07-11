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

export const availableCategories = [
  {
    name: 'News and stories',
    types: ['article', 'press_release'],
    subtypes: ['Speech','Story', 'Press release', 'Series'],
  },
  {
    name: 'Reports and publications',
    types: ['resource', 'report_flagship'],
    subtypes: []
  },
  {
    name: 'Event Resources',
    types: ['event_item'],
    subtypes: ['Agenda', 'Report', 'Flagship Report', 'Newsletter']
  },
  {
    name: 'Multimedia',
    types: ['article'],
    subtypes: ['video']
  },
  {
    name: 'Technical Highlights',
    types: ['resource'],
    subtypes: []
  },
  {
    name: 'Evaluations',
    types: ['resource'],
    subtypes: []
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
