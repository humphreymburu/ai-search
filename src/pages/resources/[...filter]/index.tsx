import type { NextPage } from "next";
import Head from "next/head";
import type { NextRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React, { useEffect, useState } from "react";
import { batch, useDispatch } from "react-redux";
import useSWR from "swr";
import { SearchFetcher } from "@unep/bundles/search";
import type { FilterObject } from "@unep/bundles/search/builder/v2";
import { UnepSearchQuery } from "@unep/bundles/search/builder/v2";
import FiltersWrapper from "@unep/bundles/search/filters";
import { getPageTitleFromFilterObject } from "@unep/bundles/search/filters/utils";
import SearchResults from "@unep/bundles/search/results";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import Layout from "@unep/components/Layout/Layout";
import {
  setPeopleResults,
  setSearchResources,
  setSearchResults,
  setSpeeches,
} from "@unep/store/slices/Search/search-results.slice";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";

type ResourcesProps = {
  router: NextRouter;
  filterObject: FilterObject;
};

/**
 * @todo needs to find a way to run this page in static mode
 */
const Resources: NextPage<ResourcesProps> = (props) => {
  const dispatch = useDispatch();

  const {
    router: { locale },
    filterObject,
  } = props;

  const { t } = useTranslation("common");

  const [searchQuery, setSearchQuery] = useState({});

  const { data } = useSWR(["/api/search", searchQuery], SearchFetcher, {
    revalidateOnFocus: true,
    revalidateOnMount: true,
  });

  useEffect(() => {
    filterObject.langcode = locale;

    setSearchQuery(UnepSearchQuery(filterObject));
  }, [filterObject]);

  useEffect(() => {
    try {
      if (data) {
        batch(() => {
          dispatch(setSearchResults(data.data.results[0].hits.hits));

          dispatch(setSearchResources(data.data.results[1].hits.hits));

          dispatch(setPeopleResults(data.data.results[2].hits.hits));

          dispatch(setSpeeches(data.data.results[3].hits.hits));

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
        <title>Resources | UNEP</title>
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
          <h1 className="tracking-wide font-bold">{`${t(
            "Resources"
          )}${getPageTitleFromFilterObject(props.filterObject)}`}</h1>
        </div>
      </div>

      <div className="container sub-container mx-auto flex flex-col-reverse bg-white font-sans min-h-screen md:flex-row-reverse">
        <SearchResults />
        {filterObject.mode !== "chat" && !filterObject.ai && <FiltersWrapper />}
      </div>
    </Layout>
  );
};

export async function getServerSideProps({ locale }) {
  return {
    props: {
      results: [],
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}

export default withSearchParameters(Resources);
