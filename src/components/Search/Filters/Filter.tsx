import {QueryFilter} from "@unep/utils/types/query-parameter.type";
import {useDispatch} from "react-redux";
import {setFilters} from "@unep/store/slices/Search/search-slice";

type FilterProps = {
    singleFilter: QueryFilter,
    active: boolean
}

export default function Filter({singleFilter, active}: FilterProps) {
    const dispatch = useDispatch();

    const updateFilters = () => {
        dispatch(setFilters(singleFilter))
    }

    return (
        <button type="button"
            onClick={updateFilters}
            className={`cursor-pointer inline-flex relative items-center py-2 px-4 w-full text-sm font-medium hover:bg-gray-100 hover:text-unep-blue focus:z-10 focus:ring-2 focus:text-unep-blue dark:border-gray-600 dark:hover:bg-gray-600 
            dark:hover:text-white dark:focus:ring-gray-500 dark:focus:text-white ${active ? 'text-unep-blue' : ''}`}
        >
            {singleFilter.name}
        </button>
    )
}
