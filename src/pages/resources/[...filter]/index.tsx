import { batch, useDispatch } from "react-redux";
import { FilterObject, UnepSearchQuery } from "@unep/bundles/search/builder/v2";
import React, { useEffect, useState } from "react";
import FiltersWrapper from "@unep/bundles/search/filters";
import Head from "next/head";
import Layout from "@unep/components/Layout/Layout";
import SearchResults from "@unep/bundles/search/results";
import useSWR from "swr";
import withSearchParameters from "@unep/bundles/search/HOC/withSearchParameters";
import { NextPage } from "next";
import { NextRouter } from "next/router";
import { SearchFetcher } from "@unep/bundles/search";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";
import { setSearchResults } from "@unep/store/slices/Search/search-results.slice";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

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
    setSearchQuery(UnepSearchQuery(filterObject));
  }, [filterObject]);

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
