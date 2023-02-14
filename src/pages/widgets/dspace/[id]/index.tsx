import axios from "axios";
import Image from "next/image";

// https://www.unep.org/widget/dspace/default?handle=&publication_id=mapnik
export async function getServerSideProps({ query }: any) {
  const queryParams = query.query;

  const response = await axios.get(`http://data-api.unenvironment.xyz/items/dspace_resources?search=${queryParams}`, {
    headers: {
      Authorization: "Bearer FLe6kuLKEDpT-1zkGxdgvnxmC9G9EnBq"
    }
  });

    const res = response.data.data;

    for (let i = 0; i < res.length; i += 1) {
      const pageviews = res[i].ga_v3_page_views;
      const downloads = res[i].ga_v3_all_downloads;

      return {
        props: {
          pageviews: pageviews || 0,
          downloads: downloads || 0
        }
      }
    }
  }
}

function DspaceWidget(props: any) {
    return (
        <div>
          <div className="flex flex-row">
            <Image className="pl-1" height={25} width={25} src="/static/icons/download-icon.svg" alt="download-icon" />
            <h4 className="pl-2"><span className="font-bold">{props.downloads}</span> Downloads</h4>
          </div>
          <div className="flex flex-row">
            <Image className="pl-1" height={25} width={25} src="/static/icons/eye-icon.svg" alt="eye-icon" />
            <h4 className="pl-2"><span className="font-bold">{props.pageviews}</span> Page Views</h4>
          </div>
        </div>
    )
}

export default DspaceWidget;
