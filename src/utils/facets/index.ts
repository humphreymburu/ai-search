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

export default function ProcessFacets() {
  return {
    topics: processTopics(),
    tags: processTags(),
    countries: processCountries(),
    regions: processRegions(),
  }
}
