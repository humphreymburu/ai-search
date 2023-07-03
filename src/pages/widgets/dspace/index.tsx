import { ArrowDownCircleIcon, EyeIcon } from "@heroicons/react/24/solid";
import type { GetServerSideProps } from "next";
import { useRouter } from "next/router";

import Icons from "@unep/components/Widget/Icons";
import type { WidgetType } from "@unep/utils/types/widgets.type";

export const getServerSideProps: GetServerSideProps = async () => {
  const dspaceAnalyticsData: WidgetType = {
    pageviews: 0,
    downloads: 0,
  };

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
