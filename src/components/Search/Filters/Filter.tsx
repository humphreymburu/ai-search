import {QueryFilter} from "@unep/utils/types/query-parameter.type";

type FilterProps = {
    singleFilter: QueryFilter,
    onClick?: () => void
}

export default function Filter({singleFilter, onClick}: FilterProps) {
    return (
        <div
            onClick={() => {
                //dispatch something
            }}
        >
            {singleFilter.name}
        </div>
    )
}
