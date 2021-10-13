import CheckBox from "@unep/components/Form/Checkbox";
import {useDispatch, useSelector} from "react-redux";
import {
  setContentCategory,
  setResourceType,
  unsetContentCategory,
  unsetResourceType
} from "@unep/store/slices/Search/search-slice";
import {RootState} from "@unep/store/Store";
import {availableCategories} from "@unep/utils/facets";
import {useEffect} from "react";

interface AggregationBucket {
  key:string;
  doc_count: number
}

function Categories() {
  const dispatch = useDispatch();

  const { search, search_results } = useSelector((state: RootState) => state);

  /**
   * @todo base categories should not be hardcoded
   */
  const buildResourceTypesCollection = (): AggregationBucket[] => {
    let resourceTypes:AggregationBucket[] = [];

    const selectedCategories = search.category;
    const {aggregations} = search_results;

    if (selectedCategories.includes('News and stories')) {
      const bucket = aggregations.story_type;

      resourceTypes = [...resourceTypes, ...bucket.buckets]
    }

    if (selectedCategories.includes('Reports and publications')) {
      const bucket = aggregations.resource_type;

      resourceTypes = [...resourceTypes, ...bucket.buckets]
    }

    console.log(resourceTypes);
    return resourceTypes;
  }

  useEffect(() => {
    buildResourceTypesCollection()
  }, [search_results])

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

        {search.category.length > 0 &&
          <div className={'mt-4'}>
            <div className={'font-semibold uppercase text-sm'}>
              Resource Type
            </div>
            <div>
              {
                buildResourceTypesCollection().map((resource, key) => {
                  return (
                      <CheckBox
                          key={key}
                          label={resource.key}
                          onChange={(e) => {
                            if(e.target.checked) {
                              dispatch(setResourceType(resource.key))
                            } else {
                              dispatch(unsetResourceType(resource.key))
                            }
                          }}
                          checked={search.resourceType.includes(resource.key)}
                          dark={false}
                      />
                  )
                })
              }
            </div>
          </div>
        }
      </div>
  )
}

export default Categories;
