import axios from "axios";

// https://www.unep.org/widget/dspace/default?handle=&publication_id=mapnik
export async function getServerSideProps() {
    // Send query to directus using params
    const response = await axios.get("http://data-api.unenvironment.xyz/items/dspace_resources", {
    params: {},
    headers: {
      Authorization: "Bearer FLe6kuLKEDpT-1zkGxdgvnxmC9G9EnBq"
    }
  });

  console.log(response.data);

    return {
        props: {
            pageviews: 0,
            downloads: 0
        }
    }
}

function DspaceWidget(props) {
    return (
        <div>
            <div>{props.pageviews}</div>
            <div>{props.downloads}</div>
        </div>
    )
}

export default DspaceWidget;