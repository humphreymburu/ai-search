// filterUtils.js
export function createUniqueKeysSet(buckets) {
  return new Set(buckets.map((bucket) => bucket.key));
}

export function filterFilterArray(filterArray, keysSet) {
  return filterArray.filter(
    (filter) => keysSet.has(filter.name) || filter.name === "All"
  );
}
