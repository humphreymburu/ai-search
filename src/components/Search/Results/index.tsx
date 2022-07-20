import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import {Result} from "@unep/utils/types/search-result.type";
import Pagination from "@unep/components/Pagination";
import SearchBox from "../Facets/SearchBox";
import Message from "../Results/Message";
import {useState, useEffect} from "react";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import ResourcePlaceholder from "./ResourcePlaceholder";
import StoryPlaceholder from "./StoryPlaceholder";
import {useRouter} from 'next/router'
import {forEach, forIn, filter as Filter, every as Every} from 'lodash';
import Spinner from "@unep/components/Spinner/spinner";



function SearchResults() {

    const dispatch = useDispatch();

    const {search, search_results} = useSelector((state: RootState) => state);

    const router = useRouter()
    console.log(router, "router")

    const parseImageURL = (node: Result) => {
        let url;

        if (['press_release','article', 'event_item'].includes(node._source.type)) {
            url = node._source.billboard_image?.url
        }

        return url;
    }

    const parseResourceImageURL = (node: Result) => {
        let url;

        if (node._source.type === 'resource') {
            url = node._source.resource_cover_image
        }

        return url;
    }

    const parsePromoImageURL = (node: Result) => {
        let url;

        if (node._source.type === 'resource') {
            url = node._source.promo_image
        }

        return url;
    }


    const [hideReports, setHideReports] = useState(true)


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

        if (node._source.type === 'event_item') {
            return 'Event';
        }

        if (node._source.type === 'report_flagship') {
            return 'Flagship Report';
        }

        return type;
    }


    const resourcesPerPage = 3;

    const [resourcesToShow, setResourcesToShow] = useState<Result[]>([]);
    const [searchData, setSearchData] = useState<Result[]>([]);

    const [next, setNext] = useState(3);

    const loopWithSlice = (next, resourcesPerPage) => {
        const toShow = search_results.resources.slice(
            resourcesToShow.length,
            resourcesToShow.length + resourcesPerPage
        );
        setResourcesToShow([...resourcesToShow, ...toShow]);
    };

    useEffect(() => {

        const rez: Result[] | any = search_results.resources;

        const listsRes = ['Newsletter', 'Case study']


        const filteredReports = Filter(rez, function (n) {

            return !n._source.title.includes('Inger Andersen') && !n._source.title.includes('Executive Director') && Every(listsRes, o => !n._source.resource_type?.name.includes(o));
        })


        if (search_results.resources) {
            setResourcesToShow(rez.slice(0, 3))
        }

    }, [search_results.resources]);

    const handleShowMoreResources = () => {
        let loadedMore = next + resourcesPerPage;
        loopWithSlice(next, loadedMore);
        setNext(next + resourcesPerPage);
    };

    /**
     * @todo base categories should not be hardcoded
     */
    const buildResourceTypesCollection = (): AggregationBucket[] => {
        let resourceTypes: AggregationBucket[] = [];

        const selectedCategories = search.type;
        const {aggregations} = search_results;

        if (selectedCategories.includes('Reports and publications')) {
            const bucket = aggregations.resource_type;

            resourceTypes = [...resourceTypes, ...bucket.buckets]
        }

        return resourceTypes;
    };

    useEffect(() => {
        buildResourceTypesCollection()
    }, [search_results]);


    const [setlang, setLinkLang] = useState('en')
    useEffect(() => {
        const lang = search.langcode;
        setLinkLang(lang);
    }, [dispatch])


    return (
        <div className={'mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:px-8'}>
            <SearchBox/>

            <div className="flex flex-row flex-wrap mb-6">
                {/*{resourcesToShow.length > 0 && search.keywords.length > 0 ? <div style={{ display: search.reportType[0] === "Report" ? "none" : "block" }} className="flex w-full"><h1 className="font-semibold uppercase text-sm">Reports and Publications</h1></div>: ''}*/}


                {resourcesToShow.length > 0 && search.keywords.length > 0 ? resourcesToShow.map((node: Result, key) => {

                    return (
                        <>
                            <div key={node._id} className={'flex md:flex-col mb-4 pb-0 md:w-1/3'}>
                                <div className={'py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-xs text-grey-200 pb-3'}>

                                    {parseResourceImageURL(node) == undefined || parseResourceImageURL(node) == null ?
                                        <div className={'w-100 pb-3 md:py-0 h-40 overflow-hidden'}>
                                            <ResourcePlaceholder alt={node._source.title} />
                                        </div> :
                                        <div className={'w-100 pb-3 md:py-0 h-40 overflow-hidden'}>
                                            <img src={parseResourceImageURL(node) || parsePromoImageURL(node)} alt={node._source.title} />
                                        </div>
                                    }
                                    <div className="my-3 uppercase flex md:flex-row">
                                        <div
                                            className={'mr-2'}>{(new Date(node._source.publication_date).toDateString())}</div>
                                        {parseResultType(node) !== undefined &&
                                            <>
                                                <span className={'mr-2'}>|</span>
                                                <div>
                                                    {parseResultType(node)}
                                                </div>
                                            </>
                                        }
                                    </div>

                                    <div className={'flex flex-col-reverse md:flex-row'}>
                                        <div className={'w-100 md:w-full'}>
                                            <div
                                                className={'text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100'}>
                                                <a href={`https://www.unep.org/${node._source.nid}`}>
                                                    {node._source.title}
                                                </a>
                                            </div>
                                            <div dangerouslySetInnerHTML={{__html: node._source.synopsis}}/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )
                }) : ''}


                {resourcesToShow.length > 0 && search.keywords.length > 0 ?
                    <div className="flex w-full">
                        {/*<button type="button" onClick={findMoreResources}*/}
                        {/*        className="mb-6 py-4 text-blue-100 bg-transparent hover:bg-transparent font-medium rounded-lg text-sm pr-5 text-left inline-flex items-start dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">*/}
                        {/*    More Reports*/}
                        {/*    <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor"*/}
                        {/*         viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">*/}
                        {/*        <path fillRule="evenodd"*/}
                        {/*              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"*/}
                        {/*              clipRule="evenodd"></path>*/}
                        {/*    </svg>*/}
                        {/*</button>*/}
                    </div> : ''
                }


            </div>

            {search_results.data.length > 0 ? search_results.data.map((node: Result, key) => {
                return (
                    <div key={node._id} className={'flex flex-col border-b mb-6 pb-6'}>
                        <div className={'flex uppercase text-xs text-grey-200 pb-3'}>
                            <div
                                className={'mr-2'}>{(new Date(node._source.type === 'event_item' ? node._source.event_start_date : node._source.publication_date).toDateString())}</div>
                            {parseResultType(node) !== undefined &&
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
                                <div
                                    className={'text-lg md:text-2xl font-bold leading-snug md:leading-8 pr-0 md:pr-6 pb-3 md:pb-0 text-blue-100'}>
                                    <a href={`https://www.unep.org/${node._source.nid}`}>
                                        {node._source.title}
                                    </a>
                                </div>
                                <div
                                    dangerouslySetInnerHTML={node._source.type === 'resource' ? {__html: node._source.body.substring(0, 210) + "..."} : {__html: node._source.synopsis}}/>
                            </div>

                            {node._source.type === 'resource' ?

                                <div className={'w-100 md:w-3/12 pb-3 md:py-0 md:ml-3 h-28 overflow-hidden'}>

                                    {parseResourceImageURL(node) == undefined || parseResourceImageURL(node) == null ?
                                        <div className={'w-100 pb-3 md:py-0 h-40 overflow-hidden'}>
                                            <ResourcePlaceholder alt={node._source.title} />
                                        </div> :
                                        <div className={'w-100 pb-3 md:py-0 h-40 overflow-hidden'}>
                                            <img src={parseResourceImageURL(node) || parsePromoImageURL(node)} alt={node._source.title} className={'object-center w-full'} />
                                        </div>
                                    }
                                </div>
                                :

                                <div className={'w-100 md:w-3/12 pb-3 md:py-0 md:ml-3 h-28 overflow-hidden'}>
                                    {parseImageURL(node) == undefined || parseImageURL(node) == null ?
                                        <div className={'w-100 pb-3 md:py-0 h-40 overflow-hidden'}>
                                            <StoryPlaceholder alt={node._source.title} /></div> :
                                        <div className={'w-100 pb-3 md:py-0 h-40 overflow-hidden'}>
                                            <img src={parseImageURL(node)} alt={node._source.title} className={'object-center w-full'} />
                                        </div>}


                                </div>
                            }


                        </div>
                    </div>
                )
            }) : search_results.data.length > 0  ? '' : <Message/>
            }


            {search_results.data.length > 0 &&
                <Pagination/>
            }
        </div>
    )
}

export default SearchResults;
