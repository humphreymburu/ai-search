import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import type { FC } from "react";
import { useSelector } from "react-redux";
import EventTypeFilter from "@unep/bundles/events/filters/EventTypeFilter";
import CurrentPosition from "@unep/components/pagination/current-items";
import type { RootState } from "@unep/store/Store";
import DurationTypeFilter from "./DurationTypeFilter";
import RegionFilter from "./RegionFilter";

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
  const sixMonthsAgo = new Date();
  const filterBy = router.query.filter?.[3]?.split("=")[1];

  // Filter the eventMonthBuckets based on the date range
  const filteredEventMonthBuckets = eventMonthBuckets.filter((bucket) => {
    const bucketDate = new Date(bucket.key);
    if (filterBy === "latest") {
      sixMonthsAgo.setMonth(currentDate.getMonth() + 6);
      return bucketDate >= currentDate && bucketDate <= sixMonthsAgo;
    } else {
      sixMonthsAgo.setMonth(currentDate.getMonth() - 6);
      return bucketDate <= currentDate && bucketDate >= sixMonthsAgo;
    }
  });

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

      {locale !== "ru" && locale !== "ar" && (
        <div key="rangeFilter">
          <div className={"font-semibold uppercase text-sm my-4"}>
            {t("Filter by Duration ")}
          </div>
          <DurationTypeFilter eventMonthBuckets={filteredEventMonthBuckets} />
        </div>
      )}
    </div>
  );
};

export default FiltersWrapper;
