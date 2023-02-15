import { GetServerSideProps } from "next";
import { ArrowDownCircleIcon, EyeIcon, } from "@heroicons/react/24/solid";
import { GraphQLClient } from "graphql-request";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const static_token = process.env.DIRECTUS_STATIC_TOKEN;
  const endpoint = process.env.DIRECTUS_ENDPOINT;

  const bitstream_url = context.resolvedUrl.slice(38);
  const decoded_bitstream = decodeURIComponent(bitstream_url);

  const getData = (query: string) => `
    query {
      dspace_resources(
        limit: 1
        sort: "-meta_scrape_date"
        filter: {
          dspace_bitstream_url: {
            _eq: "${query}"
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
  
  const getResources = await gqlClient().request(getData(decoded_bitstream));
  
  const downloads = getResources.dspace_resources[0].ga_v3_all_downloads;
  const pageviews = getResources.dspace_resources[0].ga_v3_publication_pageviews;

  return {
    props: {
      pageviews: pageviews ? 0 : pageviews,
      downloads: downloads ? 0 : downloads
    }
  };
};

export default function Widget(props) {
  const {query} = useRouter();
  
  return (
    <>
    {'bitstream_url' in query && 
      <div>
        <div className="flex flex-row">
          <ArrowDownCircleIcon className="pl-1 fill-[#0084b4]" height={25} width={25} />
          <h4 className="pl-2"><span className="font-bold">{props.downloads}</span> Downloads</h4>
        </div>
        <div className="flex flex-row">
          <EyeIcon className="pl-1 fill-[#0084b4]" height={25} width={25} />
          <h4 className="pl-2"><span className="font-bold">{props.pageviews}</span> Page Views</h4>
        </div>
      </div>
    }
    {('bitstream_url' in query) === false &&
      <div>No data</div>   
    }
    </>
  );
}
