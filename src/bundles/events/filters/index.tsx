import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import type { FC } from "react";
import { useSelector } from "react-redux";
import EventTypeFilter from "@unep/bundles/events/filters/EventTypeFilter";
import CurrentPosition from "@unep/components/pagination/current-items";
import type { RootState } from "@unep/store/Store";
import DurationTypeFilter from "./DurationTypeFilter";
import RegionFilter from "./RegionFilter";
import YearTypeFilter from "./YearTypeFilter";

interface EventTypeFilter {
  name: string;
}

const FiltersWrapper: FC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { locale } = router;
  const { search, search_results } = useSelector((state: RootState) => state);

  const eventMonthBuckets: { key: string | any; doc_count: number }[] =
    search_results.aggregations.event_months.buckets;

  const currentDate = new Date();
  const newDate = new Date();

  const queryParams = router.query.filter as string[] | undefined;

  // Use conditional check to ensure queryParams is defined and has the "filter_by" property
  const filterBy =
    queryParams && queryParams.some((param) => param.startsWith("filter_by="))
      ? Object.fromEntries(queryParams.map((param) => param.split("=")))[
          "filter_by"
        ]
      : undefined;

  // Filter the eventMonthBuckets based on the date range
  const filteredEventMonthBuckets = eventMonthBuckets.filter((bucket) => {
    const bucketDate = new Date(bucket.key);
    newDate.setMonth(currentDate.getMonth() - 1); // Subtract one month

    if (filterBy === "latest") {
      const sixMonthsAhead = new Date(currentDate);
      sixMonthsAhead.setMonth(currentDate.getMonth() + 7);

      return bucketDate >= newDate && bucketDate <= sixMonthsAhead;
    }

    return true;
  });

  // Function to extract unique years and use doc_count as the count for each year
  const getDistinctYearsAndEventCounts = (eventDayBuckets) => {
    const yearMap = new Map();

    eventDayBuckets.forEach((bucket) => {
      const bucketDate = new Date(bucket.key_as_string);
      const year = bucketDate.getFullYear();
      const eventCount = bucket.doc_count;

      if (!yearMap.has(year)) {
        yearMap.set(year, eventCount);
      } else {
        yearMap.set(year, yearMap.get(year) + eventCount);
      }
    });

    const distinctYears = Array.from(yearMap.entries()).map(
      ([year, count]) => ({
        key_as_year: year,
        doc_count: count,
      })
    );

    return distinctYears;
  };

  const distinctYearsAndEventCounts = getDistinctYearsAndEventCounts(
    filteredEventMonthBuckets
  );

  return (
    <div
      className={"mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3"}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="w-full block pt-4 pb-6">
        {search.pagination.total !== 0 && (
          <CurrentPosition
            total_items={search.pagination.total ?? 0}
            current_page={search.pagination.offset ?? 0}
          />
        )}
      </div>

      <div key="eventTypeFilter">
        <div className={"font-semibold uppercase text-sm my-4"}>
          {t("Filter by Event Type")}
        </div>
        <EventTypeFilter />
      </div>

      <div key="regionFilter">
        <div className={"font-semibold uppercase text-sm my-4"}>
          {t("Filter by Region ")}
        </div>
        <RegionFilter />
      </div>

      {locale !== "ru" &&
        locale !== "ar" &&
        filteredEventMonthBuckets.length > 0 &&
        filterBy !== "past" && (
          <div key="rangeFilter">
            <div className={"font-semibold uppercase text-sm my-4"}>
              {t("Filter by Month ")}
            </div>
            <DurationTypeFilter eventMonthBuckets={filteredEventMonthBuckets} />
          </div>
        )}

      {filterBy === "past" && (
        <div key="yearFilter">
          <div className={"font-semibold uppercase text-sm my-4"}>
            {t("Filter by Year ")}
          </div>
          <YearTypeFilter eventMonthBuckets={distinctYearsAndEventCounts} />
        </div>
      )}
    </div>
  );
};

export default FiltersWrapper;
