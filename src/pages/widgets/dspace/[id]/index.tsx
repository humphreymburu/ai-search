export default const DspaceWidget = (props) => {
    return (
        <div>
            <div>Downloads</div>
            <div>Pageviews</div>
        </div>
    )
}

// https://www.unep.org/widget/dspace/default?handle=&publication_id=mapnik
export getServerSideProps() {
    // Send query to directus using params

    return {
        props: {
            pageviews: 0,
            downloads: 0
        }
    }
}