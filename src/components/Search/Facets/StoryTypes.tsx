import CheckBox from "@unep/components/Form/Checkbox";
import { useDispatch, useSelector } from "react-redux";
import {
    setStoryType,
    unsetStoryType,
} from "@unep/store/slices/Search/search-slice";
import { RootState } from "@unep/store/Store";
import { availableStoryTypes } from "@unep/utils/facets";
import { useEffect } from "react";
import { AggregationBucket } from "@unep/utils/types/search-result.type";
import { useTranslation } from 'next-i18next';

function StoryTypes() {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const { aggregations } = useSelector((state: RootState) => state.search_results);

    const { search } = useSelector((state: RootState) => state);


    // Get the topics from the aggregations



    return (
        <div className={'mb-0'}>
            
            <div className={'pt-0'}>
                {
                    availableStoryTypes.map((option, key) => {
                        return (

                            <CheckBox
                                key={key}
                                label={t(option.type)}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        dispatch(setStoryType(option.name))
                                    } else {
                                        dispatch(unsetStoryType(option.name))
                                    }
                                }}
                                checked={search.storyType.includes(option.name)}
                                dark={false}
                            />
                        )
                    })
                }

            </div>


        </div>
    )
}

export default StoryTypes;
