function Resources() {
  return <div></div>;
}

export const getServerSideProps = async (ctx) => {
  const { res } = ctx;

  res.writeHead(301, { location: "/resources/filter" });

  res.end();

  return {
    props: {},
  };
};

export default Resources;
