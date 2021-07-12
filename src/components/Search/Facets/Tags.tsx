import {useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import CheckBox from "@unep/components/Form/Checkbox";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import SelectBox from "@unep/components/Form/SelectBox";

function Tags() {
  const {aggregations} = useSelector((state: RootState) => state.search_results);

  // Get the topics from the aggregations
  const {tags} =aggregations;

  const mapOptions = () => {
    const q = tags.tags.buckets.map((bucket: AggregationBucket) => {
      const obj = {
        label: '',
        value: ''
      };

      obj.label = bucket.key;

      return obj;
    })

    return q;
  }

  return (
      <div>
        <div>Tags</div>
        <div>
          <SelectBox
              dark={false}
              options={mapOptions()}
              defaultValue={{ label: '', value: '' }}
              onChange={(e) => {

              }}
          />
        </div>
      </div>
  )
}

export default Tags;
