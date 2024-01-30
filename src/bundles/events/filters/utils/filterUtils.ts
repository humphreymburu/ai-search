// filterUtils.js
export function createUniqueKeysSet(buckets) {
  return new Set(buckets.map((bucket) => bucket.key));
}

export function filterFilterArray(filterArray, keysSet) {
  return filterArray.filter(
    (filter) => keysSet.has(filter.name) || filter.name === "All"
  );
}

export const formatMonthObject = (monthString) => {
  const [year, month] = monthString.split("-");
  const formattedDate = new Date(`${year}-${month}-01`);
  const monthName = formattedDate.toLocaleString("default", { month: "long" });

  return `${monthName}&${year}`;
};

export const formatYear = (monthString) => {
  const [year] = monthString.split("-");
  return parseInt(year, 10);
};
