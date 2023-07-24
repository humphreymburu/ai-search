import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import type { FC } from "react";
import { useSelector } from "react-redux";
import { sidebarFilters } from "@unep/bundles/search/filters/data";
import SingleFilter from "@unep/bundles/search/filters/single.filter";
import CurrentPosition from "@unep/components/pagination/current-items";
import type { RootState } from "@unep/store/Store";

const FiltersWrapper: FC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { locale } = router;
  const { search } = useSelector((state: RootState) => state);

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

      <div className={"font-semibold uppercase text-sm mb-4"}>
        Filter by Type
      </div>

      {sidebarFilters.map((singleFilter, key) => (
        <SingleFilter filter={singleFilter} key={key} />
      ))}

      <div className={"font-semibold uppercase text-sm my-4"}>
        <Link
          href="https://www.unep.org/data-resources"
          className="hover:text-unep-blue"
        >
          {t("VIEW DATA RESOURCES")}
        </Link>
      </div>
    </div>
  );
};

export default FiltersWrapper;
