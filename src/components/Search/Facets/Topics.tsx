import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import CheckBox from "@unep/components/Form/Checkbox";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import {
  setContentTopic,
  unsetContentTopic
} from "@unep/store/slices/Search/search-slice";
import { useTranslation } from 'next-i18next';


function Topics() {
  
  const { t } = useTranslation();

  const dispatch = useDispatch();

  const {aggregations} = useSelector((state: RootState) => state.search_results);

  const { search } = useSelector((state: RootState) => state);

 
  // Get the topics from the aggregations
  const {topics} =aggregations;

  console.log("aggregations", topics.topics.buckets)


  return (
      <div className={'mb-4 mt-4'}>
        <div className={'font-semibold uppercase text-sm'}>
          {t('Topics')}
        </div>
        <div className={'pt-2'}>
          {
            topics.topics.buckets.map((bucket:AggregationBucket, key) => {
              return (
                  <div key={key}>
                    <CheckBox
                        key={key}
                        label={t(bucket.key)}
                        dark={false}
                        checked={search.topics.includes(bucket.key)}
                        onChange={(e) => {
                          if(e.target.checked) {
                            dispatch(setContentTopic(bucket.key))
                          } else {
                            dispatch(unsetContentTopic(bucket.key))
                          }
                        }}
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
