import { GetServerSideProps, GetServerSidePropsContext } from "next";
import { ArrowDownCircleIcon, EyeIcon, } from "@heroicons/react/24/solid";
import { GraphQLClient } from "graphql-request";
import { ParsedUrlQuery } from "querystring";
import { useRouter } from "next/router";

interface IQueryParameter extends ParsedUrlQuery {
  bitstream_url: string
}

export const getServerSideProps: GetServerSideProps = async (context: GetServerSidePropsContext) => {
  const static_token = process.env.DIRECTUS_STATIC_TOKEN;
  const endpoint = process.env.DIRECTUS_ENDPOINT;

  //@ts-expect-error
  const {query: queryParameters}: GetServerSidePropsContext<IQueryParameter> = context;

  const dspaceAnalyticsData = {
    pageviews: 0,
    downloads: 0
  }

  if ('bitstream_url' in queryParameters) {
    //@ts-expect-error
    const urlString = Buffer.from(queryParameters.bitstream_url, 'base64').toString('utf-8');
    
    const query =`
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
          ga_v4_publication_pageviews
        }
      }
    `;
    
      const gqlClient = () => new GraphQLClient(`${endpoint}/graphql`, {
          headers: {
            Authorization: `Bearer ${static_token}`
          }
      });
      
      const getResources = await gqlClient().request(query);
      
      if (getResources.dspace_resources.length > 0) {
        dspaceAnalyticsData.downloads = getResources.dspace_resources[0].ga_v3_all_downloads;
        dspaceAnalyticsData.pageviews = getResources.dspace_resources[0].ga_v3_publication_pageviews;
      }
  }
  

  return {
    props: {...dspaceAnalyticsData}
  };
};

export default function Widget(props) {
  const {query} = useRouter();
  
  return (
    <>
    {'bitstream_url' in query && 
      <div>
        <div className="flex flex-row text-2xl gap-1 items-center">
          <ArrowDownCircleIcon className="text-blue-500 h-10"/>
          <span className="font-bold">{props.downloads}</span>
          <span className="pl-2"> Downloads</span>
        </div>
        <div className="flex flex-row text-2xl gap-1 items-center">
          <EyeIcon className="text-blue-500 h-10"/>
          <span className="font-bold">{props.pageviews}</span>
          <span className="pl-2"> Pageviews</span>
        </div>
      </div>
    }
    {('bitstream_url' in query) === false &&
      <div>No data</div>   
    }
    </>
  );
}
