import {QueryFilter} from "@unep/utils/types/query-parameter.type";
import {useDispatch} from "react-redux";
import {setFilters} from "@unep/store/slices/Search/search-slice";

type FilterProps = {
    singleFilter: QueryFilter,
}

export default function Filter({singleFilter}: FilterProps) {
    const dispatch = useDispatch();

    const updateFilters = () => {
        dispatch(setFilters(singleFilter))
    }

    return (
        <div
            onClick={updateFilters}
            className={'cursor-pointer'}
        >
            {singleFilter.name}
        </div>
    )
}
