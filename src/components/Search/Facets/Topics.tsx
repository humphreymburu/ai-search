import {useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import CheckBox from "@unep/components/Form/Checkbox";
import {AggregationBucket} from "@unep/utils/types/search-result.type";

function Topics() {
  const {aggregations} = useSelector((state: RootState) => state.search_results);

  // Get the topics from the aggregations
  const {topics} =aggregations;

  return (
      <div className={'mb-4'}>
        <div className={'font-bold'}>
          Topics
        </div>
        <div>
          {
            topics.topics.buckets.map((bucket:AggregationBucket, key) => {
              return (
                  <div>
                    <CheckBox
                        key={key}
                        label={bucket.key}
                        onChange={() => {}}
                        dark={false}
                    />
                  </div>
              )
            })
          }
        </div>
      </div>
  )
}

export default Topics;
