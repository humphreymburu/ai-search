import CheckBox from "@unep/components/Form/Checkbox";
import {useDispatch, useSelector} from "react-redux";
import {setContentCategory, unsetContentCategory} from "@unep/store/slices/Search/search-slice";
import {RootState} from "@unep/store/Store";
import {availableCategories} from "@unep/utils/facets";

function Categories() {
  const dispatch = useDispatch();

  const { search } = useSelector((state: RootState) => state);

  return (
      <div className={'mb-4'}>
        <div className={'font-semibold uppercase text-sm'}>
          Filter by category
        </div>
        <div className={'pt-2'}>
          {
          availableCategories.map((option, key) => {
            return (
                <CheckBox
                    key={key}
                    label={option.name}
                    onChange={(e) => {
                      if(e.target.checked) {
                        dispatch(setContentCategory(option.name))
                      } else {
                        dispatch(unsetContentCategory(option.name))
                      }
                    }}
                    checked={search.category.includes(option.name)}
                    dark={false}
                />
            )
          })
        }
        </div>
      </div>
  )
}

export default Categories;
