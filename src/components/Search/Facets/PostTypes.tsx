import CheckBox from "@unep/components/Form/Checkbox";
import { useDispatch, useSelector } from "react-redux";
import {
    setPostType,
    setContentCategory,
    unsetContentCategory,
    unsetPostType,
} from "@unep/store/slices/Search/search-slice";
import { RootState } from "@unep/store/Store";
import { availablePostTypes } from "@unep/utils/facets";
import { useEffect } from "react";
import { AggregationBucket } from "@unep/utils/types/search-result.type";
import { useTranslation } from 'next-i18next';

function PostTypes() {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const { aggregations } = useSelector((state: RootState) => state.search_results);

    const { search } = useSelector((state: RootState) => state);


    return (
        <div className={'mb-0'}>
            <div className={'pt-0'}>
                {
                    availablePostTypes.map((option, key) => {
                        return (
                            <CheckBox
                                key={key}
                                label={t(option.type)}
                                onChange={(e) => {
                                    switch (option.type) {
                                        case 'Event':
                                            if (e.target.checked) {
                                                dispatch(setContentCategory(option.name))
                                            } else {
                                                dispatch(unsetContentCategory(option.name))
                                            }
                                            break;
                                        default:
                                            if (e.target.checked) {
                                                dispatch(setPostType(option.name))
                                            } else {
                                                dispatch(unsetPostType(option.name))
                                            }
                                    }
                                }}
                                checked={search.category.includes(option.name) || search.postType.includes(option.name) }
                                dark={false}
                            />
                        )
                    })
                }

            </div>
        </div>
    )
}

export default PostTypes;
