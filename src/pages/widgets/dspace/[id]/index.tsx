import { GetServerSideProps } from "next";
import { ArrowDownCircleIcon, EyeIcon, } from "@heroicons/react/24/solid";
import { GraphQLClient } from "graphql-request";

const static_token = process.env.DIRECTUS_STATIC_TOKEN;
const endpoint = process.env.DIRECTUS_END_POINT;

// https://www.unep.org/widget/dspace/default?bitstream_url=&publication_id=mapnik
// http://localhost:3000/widgets/dspace/default?bitstream_url=https://wedocs.unep.org/bitstream/handle/20.500.11822/11813/rsrs180.pdf?sequence=1&isAllowed=y
export const getServerSideProps: GetServerSideProps = async (context) => {
  const { bitstream_url } = context.query;

  const getData = (query: string) => `
    query {
      dspace_resources(
        limit: 1
        sort: "meta_scrape_date"
        filter: {
          dspace_bitstream_url: {
            _eq: "${query}"
          }
        }
      ) {
        id
        ga_v3_all_downloads
        dspace_bitstream_url
      }
    }
  `;

  function gqlClient() {
    return new GraphQLClient(`${endpoint}/graphql`, {
      headers: {
        Authorization: `Bearer ${static_token}`
      }
    });
  }

  const getResources = await gqlClient().request(getData(bitstream_url));
  const downloads = getResources.dspace_resources[0].ga_v3_all_downloads;
  const pageviews = getResources.dspace_resources[0].ga_v3_all_pageviews;

  return {
    props: {
      pageviews: pageviews ? 0 : pageviews,
      downloads: downloads ? 0 : downloads
    }
  };
}

export default function Home(props) {
  return (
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
  );
}
