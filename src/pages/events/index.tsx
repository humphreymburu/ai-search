function Events() {
  return <div></div>;
}

export const getServerSideProps = async (ctx) => {
  const { res } = ctx;

  res.writeHead(301, { location: "/events/filter" });

  res.end();

  return {
    props: {},
  };
};

export default Events;
