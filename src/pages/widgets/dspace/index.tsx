import { GetServerSideProps, GetServerSidePropsContext } from "next";
import { GraphQLClient } from "graphql-request";
import { useRouter } from "next/router";
import { ArrowDownCircleIcon, EyeIcon } from "@heroicons/react/24/solid";

import { DspaceResources, WidgetType } from "@unep/utils/types/widgets.type";
import Icons from "@unep/components/Widget/Icons";

export const getServerSideProps: GetServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  const static_token = process.env.DIRECTUS_STATIC_TOKEN;
  const endpoint = process.env.DIRECTUS_ENDPOINT;

  const { query: queryParameters } = context;

  const dspaceAnalyticsData: WidgetType = {
    pageviews: 0,
    downloads: 0,
  };

  if ("bitstream_url" in queryParameters) {
    //@ts-ignore
    const urlString = Buffer.from(
      queryParameters.bitstream_url,
      "base64"
    ).toString("utf-8");

    const query = `
      query getResources {
        dspace_resources(
          limit: 1
          sort: "-meta_scrape_date"
          filter: {
            dspace_bitstream_url: {
              _eq: "${urlString}"
            }
          }
        ) {
          id
          ga_v3_all_downloads
          ga_v3_publication_pageviews
        }
      }
    `;

    const gqlClient = () =>
      new GraphQLClient(`${endpoint}/graphql`, {
        headers: {
          Authorization: `Bearer ${static_token}`,
        },
      });

    if (urlString) {
      const getResources: DspaceResources = await gqlClient().request(query);

      if (getResources.dspace_resources.length > 0) {
        dspaceAnalyticsData.downloads =
          getResources.dspace_resources[0].ga_v3_all_downloads;
        dspaceAnalyticsData.pageviews =
          getResources.dspace_resources[0].ga_v3_publication_pageviews;
      }
    }
  }

  return {
    props: { ...dspaceAnalyticsData },
  };
};

export default function Widget(props) {
  const { query } = useRouter();

  return (
    <>
      {"bitstream_url" in query && (
        <div>
          <Icons count={props.downloads} name="Downloads">
            <ArrowDownCircleIcon className="text-unep-blue h-10" />
          </Icons>
          <Icons count={props.pageviews} name="Pageviews">
            <EyeIcon className="text-unep-blue h-10" />
          </Icons>
        </div>
      )}
      {"bitstream_url" in query === false && <div>No data</div>}
    </>
  );
}
