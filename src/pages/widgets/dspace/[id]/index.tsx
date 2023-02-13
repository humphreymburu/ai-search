import axios from "axios";
import Image from "next/image";

// https://www.unep.org/widget/dspace/default?handle=&publication_id=mapnik
export async function getServerSideProps() {
    const urlString = "https://www.unep.org/widget/dspace/default?handle=1329594";
  const paramString = urlString.split("?")[1];
  const queryString = new URLSearchParams(paramString);

  for (let pair of queryString.entries()) {
    const response = await axios.get(`http://data-api.unenvironment.xyz/items/dspace_resources?search=${pair[1]}`, {
      headers: {
        Authorization: "Bearer FLe6kuLKEDpT-1zkGxdgvnxmC9G9EnBq"
      }
    });

    const res = response.data.data;

    for (let i = 0; i < res.length; i += 1) {
      // const pageviews = res[i].ga_v3_page_views;
      // const downloads = res[i].ga_v3_all_downloads;

      return {
        props: {
          pageviews: 0,
          downloads: 0
        }
      }
    }
  }
}

function DspaceWidget(props) {
    return (
        <div>
            <div>
                <Image height={25} width={25} src="/static/download-icon.svg" alt="download-icon" />
                {props.downloads} Downloads
            </div>
            <div>
                <Image height={25} width={25} src="/static/eye-icon.png" alt="eye-icon" />
                {props.pageviews} Page Views
            </div>
        </div>
    )
}

export default DspaceWidget;