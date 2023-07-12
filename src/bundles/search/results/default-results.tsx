/**
 * Display default messages when no results are found
 */
export const DefaultResults = () => (
  <>
    <h2 className="text-2xl italic font-medium text-gray-900 title-font mb-2">
      No Results Found
    </h2>
    <p className="leading-relaxed text-grey-200">{`Please try another keyword.`}</p>
    <p className="leading-relaxed text-grey-200">{`If you're searching for a keyword in another language, please make sure to toggle language version on top right.`}</p>
  </>
);
