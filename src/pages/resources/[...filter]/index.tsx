import { batch, useDispatch } from "react-redux";
import React, { useEffect, useState } from "react";
import FiltersWrapper from "@unep/bundles/search/filters";
import Head from "next/head";
import Layout from "@unep/components/Layout/Layout";
import SearchResults from "@unep/bundles/search/results";
import useSWR from "swr";
import withSearchParameters from "@unep/bundles/search/HOC/withSearchParameters";
import { SearchFetcher } from "@unep/bundles/search";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";
import { setSearchResults } from "@unep/store/slices/Search/search-results.slice";
import { UnepSearchQuery } from "@unep/bundles/search/builder/v2";
import { useTranslation } from "next-i18next";

function Resources(props) {
  const dispatch = useDispatch();

  const {
    router: { locale },
    filterObject,
  } = props;

  const { t } = useTranslation("common");

  const [query] = useState(UnepSearchQuery(filterObject));

  const { data } = useSWR(["/api/search", query], SearchFetcher, {
    revalidateOnFocus: true,
    revalidateOnMount: true,
  });

  useEffect(() => {
    try {
      if (data) {
        batch(() => {
          dispatch(setSearchResults(data.data.results[0].hits.hits));
          dispatch(
            setPaginationPayload({
              total: data.data.results[0].hits.total.value,
            })
          );
        });
      }
    } catch (error) {}
  }, [data]);

  return (
    <Layout>
      <Head>
        <title>Resources</title>
        <link
          rel="shortcut icon"
          href="https://www.unep.org/themes/custom/UNEP_3Spot/favicon.ico"
        />
        <link rel="canonical" href="https://www.unep.org/resources" />
      </Head>

      <div
        className={
          "py-13 bg-unep-blue text-white flex justify-start items-center text-5xl font-bold mx-auto"
        }
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <div
          className={"container sub-container mx-auto leading-19 pl-4 sm:pl-0"}
        >
          {t("Resources")}
        </div>
      </div>

      <div
        className={
          "container sub-container flex flex-col-reverse md:flex-row-reverse mx-auto bg-white font-sans min-h-screen"
        }
      >
        <SearchResults />
        <FiltersWrapper />
      </div>
    </Layout>
  );
}

export default withSearchParameters(Resources);
