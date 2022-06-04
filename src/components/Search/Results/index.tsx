import {useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import {Result} from "@unep/utils/types/search-result.type";
import Pagination from "@unep/components/Pagination";
import SearchBox from "../Facets/SearchBox";


function SearchResults () {
  const {search_results} = useSelector((state: RootState) => state);

  const parseImageURL = (node: Result) => {
    let url;

    if (node._source.type === 'article') {
      url = node._source.billboard_image?.url
    }

    return url;
  }

  const parseResultType = (node: Result) => {
    let type;

    if (node._source.resource_type !== undefined) {
      type = node._source.resource_type.name
    }

    if (node._source.story_type !== undefined) {
      type = node._source.story_type.name
    }

    if (node._source.type === 'press_release') {
      return 'Press Release';
    }

    if (node._source.type === 'resource') {
      return 'Report';
    }

    if (node._source.type === 'report_flagship') {
      return 'Flagship Report';
    }

    return type;
  }

  return (
      <div className={'mx-auto w-11/12 md:w-2/3 flex-grow py-6 px-0 md:px-8'}>
      <SearchBox /> 
        {
          search_results.data.map((node: Result, key) => {
            return (
                <div key={node._id} className={'flex flex-col border-b mb-6 pb-6'}>
                  <div className={'flex uppercase text-xs text-grey-200 pb-3'}>
                    <div className={'mr-2'}>{(new Date(node._source.publication_date).toDateString())}</div>
                    { parseResultType(node) !== undefined &&
                      <>
                        <span className={'mr-2'}>|</span>
                        <div>
                          {parseResultType(node)}
                        </div>
                      </>
                    }
                  </div>

                  <div className={'flex flex-col-reverse md:flex-row'}>
                    <div className={'w-100 md:w-9/12'}>
                      <div className={'text-lg md:text-2xl font-bold leading-snug md:leading-8 pr-0 md:pr-6 pb-3 md:pb-0 text-blue-100'}>
                        <a href={`https://www.unep.org${node._source.path}`}>
                          {node._source.title}
                        </a>
                      </div>
                      <div dangerouslySetInnerHTML={{__html:node._source.synopsis}}/>
                    </div>
                    { parseImageURL(node) !== undefined &&
                      <div className={'w-100 md:w-3/12 pb-3 md:py-0 md:ml-3'}>
                        <img src={parseImageURL(node)} alt={node._source.title} className={'h-auto'}/>
                      </div>
                    }
                  </div>
                </div>
            )
          })
        }
        {search_results.data.length > 0 &&
          <Pagination/>
        }
      </div>
  )
}

export default SearchResults;
