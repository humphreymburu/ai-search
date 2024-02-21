import type { NextPage } from "next";
import Head from "next/head";
import type { NextRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React, { useEffect, useState } from "react";
import { batch, useDispatch } from "react-redux";
import useSWR from "swr";
import { SearchEventsFetcher } from "@unep/bundles/events";
import type { FilterObject } from "@unep/bundles/events/builder/v2";
import { EventSearchQuery } from "@unep/bundles/events/builder/v2";
import FiltersWrapper from "@unep/bundles/events/filters";
import EventFilter from "@unep/bundles/events/filters/EventFilter";
import SearchResults from "@unep/bundles/events/results";
import withSearchParameters from "@unep/bundles/events/withSearchParameters";
import Layout from "@unep/components/Layout/Layout";
import {
  setSearchResults,
  setAggregations,
} from "@unep/store/slices/Search/search-results.slice";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";
import OpensearchClient from "@unep/utils/services/op/Client";

type eventsProps = {
  router: NextRouter;
  filterObject: FilterObject;
  stickyEvent: any[];
};

/**
 * @todo needs to find a way to run this page in static mode
 */
const Events: NextPage<eventsProps> = (props) => {
  const dispatch = useDispatch();

  const {
    router: { locale },
    filterObject,
  } = props;

  const [searchQuery, setSearchQuery] = useState({});

  const { data } = useSWR(["/api/search", searchQuery], SearchEventsFetcher, {
    revalidateOnFocus: true,
    revalidateOnMount: true,
  });

  useEffect(() => {
    filterObject.langcode = locale;
    setSearchQuery(EventSearchQuery(filterObject));
  }, [filterObject]);

  useEffect(() => {
    try {
      if (data) {
        batch(() => {
          dispatch(setSearchResults(data.data.results[0].hits.hits));

          dispatch(setAggregations(data.data.results[0].aggregations));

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
        <title>Events | UNEP</title>
        <link
          rel="shortcut icon"
          href="https://www.unep.org/themes/custom/UNEP_3Spot/favicon.ico"
        />
        <link rel="canonical" href="https://www.unep.org/events" />
      </Head>

      <div
        className={
          "py-13 bg-unep-blue text-white flex justify-start items-center text-5xl font-bold mx-auto"
        }
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <div
          className={
            "container sub-container mx-auto leading-19 pl-4 sm:pl-0 flex flex-col"
          }
        >
          <EventFilter />
        </div>
      </div>

      <div
        className={
          "container sub-container flex flex-col-reverse md:flex-row-reverse mx-auto bg-white font-sans min-h-screen"
        }
      >
        <SearchResults stickyEvent={props.stickyEvent} />
        <FiltersWrapper />
      </div>
    </Layout>
  );
};

export async function getServerSideProps({ locale }) {
  const stickyEvent = await OpensearchClient().search({
    index: "v5",
    body: {
      query: {
        match: {
          nid: 36858,
        },
      },
    },
  });

  return {
    props: {
      results: [],
      stickyEvent: stickyEvent.body.hits.hits,
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}

export default withSearchParameters(Events);
