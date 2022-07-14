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
  name: 'Publication',
  type: 'Publications'
  },
  {
    name: 'Report',
    type: 'Report'
  },
  /** 
  {
    name: 'Factsheet',
    type: 'Fact Sheet'
  },
  */
]

export const availableStoryTypes = [
  {
    name: 'press_release',
    type: 'Press Release'
  }
]


export const availablePostTypes = [
  {
    name: 'Story',
    type: 'Story'
  },
  {
    name: 'Statements',
    type: 'Statements'
  },
  {
    name: 'Speech',
    type: 'Speech'
  },
  {
    name: 'Video',
    type: 'Video'
  },

]


export const availableCategories = [
  {
    name: 'Event',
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
