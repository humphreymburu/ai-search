import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";
import { AggregationBucket, Result } from "@unep/utils/types/search-result.type";
import Pagination from "@unep/components/Pagination";
import { useEffect, useState } from "react";
import SearchBox from "@unep/bundles/search/Filters/SearchBox";
import { setFilters, setPrefetch} from "@unep/store/slices/Search/search-slice";
import UnepImage from "@unep/components/Images/UnepImage";
import SortBox from "@unep/bundles/search/Filters/SortBy";
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

/**
 * Get the correct image url depending on the node type.
 *
 * @param node
 */
const parseImageURL = (node: Result) => {
    let url;

    if (['press_release', 'article', 'event_item', 'report_flagship', 'landing_page', 'our_work', 'regional_program_activity_work', 'page'].includes(node._source.type)) {
        url = node._source.billboard_image ? node._source.billboard_image?.url : '';
    } else if (['resource'].includes(node._source.type)) {
        url = node._source?.resource_cover_image ? node._source.resource_cover_image?.url : ''
    } else if (['people'].includes(node._source.type)) {
        url = node._source?.profile_picture ? node._source?.profile_picture?.url : ''
    }

    return url;
}

const parseContentType = (node: Result) => {
    let type;

    if (node._source.resource_type !== undefined) {
        type = node._source.resource_type?.name
    }


    if (node._source.story_type !== undefined) {
        type = node._source.story_type?.name
    }

    if (node._source.type === 'press_release') {
        return 'Press Release';
    }

    if (node._source.type === 'technical_highlight') {
        return 'Technical Highlight';
    }

    if (node._source.type === 'resource') {
        return node._source.resource_type?.name
    }

    if (node._source.type === 'event_item') {
        return 'Event';
    }

    if (node._source.type === 'people') {
        return 'People';
    }

    if (node._source.type === 'report_flagship') {
        return 'Flagship Report'
    }

    if (node._source.type === 'landing_page'
        || node._source.type === 'our_work'
        || node._source.type === 'feature_portal'
        || node._source.type === 'stub_content'
        || node._source.type === 'regional_program_activity_work'
        || node._source.type === 'page') {
        return 'Topic';
    }

    return type;
}

function SearchResults() {
    const dispatch = useDispatch();

    const { t } = useTranslation();

    const { search, search_results } = useSelector((state: RootState) => state);

    const [resourcesToShow, setResourcesToShow] = useState<Result[]>([]);

    const nodebody = (node: Result) => {
        const supportedContentWithBody = ['resource', 'report_flagship', 'landing_page', 'feature_portal', 'stub_content', 'our_work', 'regional_program_activity_work', 'technical_highlight', 'page'];

        if (node._source.body !== null && supportedContentWithBody.includes(node._source.type) && typeof node._source.body === 'string') {

            return node._source.body?.substring(0, 350).split('.').join(' ') + "..."
        }

        return node._source.synopsis
    }

    useEffect(() => {
        const rez: Result[] | any = search_results.resources;

        if (search_results.resources) {
            setResourcesToShow(rez.slice(0, 3))
        }

    }, [search_results.resources]);

    /**
     * @todo base categories should not be hardcoded
     */
    const buildResourceTypesCollection = (): AggregationBucket[] => {
        return [];
    };

    useEffect(() => {
        buildResourceTypesCollection()
    }, [search_results]);

    const findReports = () => {
        const reportFilter = {
            name: 'Publications',
            field_name: 'type',
            value: '',
            multi_value: ['resource', 'report_flagship']
        }
        dispatch(setFilters(reportFilter))
    }

    const findSpeeches = () => {
        const reportFilter = {
            name: 'Speeches',
            field_name: 'story_type',
            value: 'Speech'
        }
        dispatch(setFilters(reportFilter))
    }

    const options: any = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    };

    const router = useRouter();
    const { locale } = router;

    useEffect(() => {
        return () => {
            (!search.prefetch && search_results.data.length > 0) ? dispatch(setPrefetch(true)) : ''
        }
    }, [search_results])

    return (
        <div className={'mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:pr-8 md:pl-12'}>
            <SearchBox />
            <SortBox />
            <div className="flex flex-wrap pb-6">
                <h6 className="text-3xl leading-7 font-bold">  
                {search.filter?.name !== 'All' && search.filter?.name}
                </h6>
            </div>

            {search.keywords && search.keywords !== "" &&
                <>
                    <div className="flex flex-row flex-wrap mb-6">
                        {search_results.people.length > 0 ?
                            <div
                                style={{ display: search?.filter?.name !== 'All' || search_results.people.length < 0 ? "none" : "block" }}
                                className="flex w-full" dir={locale === 'ar' ? 'rtl' : 'ltr'}><h1
                                    className="font-semibold uppercase text-sm">People and Speeches</h1>
                            </div> : ''}

                        {search_results.people.length > 0 ? search_results.people.map((node: Result) => {
                            if (node._source.include_profile) {
                                return (
                                    <>
                                        <div key={node._id}
                                            style={{ display: search?.filter?.name !== 'All' ? "none" : "block" }}
                                            className={'flex md:flex-col mb-4 pb-0 md:w-1/3'}
                                            dir={locale === 'ar' ? 'rtl' : 'ltr'}>

                                            <div className={'py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3'}>
                                                <div className="w-full  md:h-40 overflow-hidden"
                                                    dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                                                    <UnepImage
                                                        imageUrl={`${parseImageURL(node)}`}
                                                        nodeType={node._source.type}
                                                        alt={node._source.title}
                                                        style={{ height: search_results.people.length > 0 ? '205px' : '' }}
                                                    /></div>
                                                <div className="my-3 uppercase flex md:flex-row">
                                                    <div
                                                        className={'mr-2'}> {
                                                            (new Date(node._source.type === "people" ? node._source.publication_date : node._source.publication_date).toLocaleDateString('en-GB', options))}
                                                    </div>
                                                    {parseContentType(node) !== undefined &&
                                                        <>
                                                            <span className={'mr-2'}>|</span>
                                                            <div>
                                                                {parseContentType(node)}
                                                            </div>
                                                        </>
                                                    }
                                                </div>

                                                <div className={'flex md:flex-row'}>
                                                    <div className={'w-100 md:w-full'}>
                                                        <div
                                                            className={'text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75'}>
                                                            <a href={`https://www.unep.org${node._source.path}`}>
                                                                {node._source.name}
                                                            </a>
                                                        </div>
                                                        <div className="hidden"
                                                            dangerouslySetInnerHTML={{ __html: node._source.biography }} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )
                            }

                        }) : ''}
                        {search_results.people.length > 0 ? search_results.speeches.slice(0, 2).map((node: Result, key) => {

                            <div style={{ display: search?.filter?.name !== 'All' ? "none" : "block" }}
                                className="flex w-full"><h1 className="font-semibold uppercase text-sm" dir={locale === 'ar' ? 'rtl' : 'ltr'}>Publications</h1>
                            </div>

                            return (
                                <>
                                    <div key={node._id!}
                                        style={{ display: search?.filter?.name !== 'All' ? "none" : "block" }}
                                        className={'flex md:flex-col mb-4 pb-0 md:w-1/3'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                                        <div className={'py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3'}>
                                            <div className="w-full  md:h-40 overflow-hidden">
                                                <UnepImage
                                                    imageUrl={`${parseImageURL(node)}`}
                                                    nodeType={node._source.type}
                                                    alt={node._source.title}
                                                    style={{ height: search_results.speeches.length > 0 ? '205px' : '' }}
                                                /></div>
                                            <div className="my-3 uppercase flex md:flex-row">
                                                <div
                                                    className={'mr-2'}>
                                                    {(new Date(node._source.publication_date).toLocaleDateString('en-GB', options))}
                                                </div>
                                                {parseContentType(node) !== undefined &&
                                                    <>
                                                        <span className={'mr-2'}>|</span>
                                                        <div>
                                                            {parseContentType(node)}
                                                        </div>
                                                    </>
                                                }
                                            </div>

                                            <div className={'flex md:flex-row'}>
                                                <div className={'w-100 md:w-full'}>
                                                    <div
                                                        className={'text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75'}>
                                                        <a href={`https://www.unep.org${node._source.path}`}>
                                                            {node._source.title}
                                                        </a>
                                                    </div>
                                                    <div className="hidden" dangerouslySetInnerHTML={{ __html: node._source.body }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )

                        }) : ''
                        }
                        {search_results.people.length > 0 ?
                            <div className="flex w-full"
                                style={{ display: search?.filter?.name !== 'All' || search_results.people.length < 0 ? "none" : "block" }} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                                <button type="button" onClick={findSpeeches}
                                    className="mb-6 py-4 text-blue-100 bg-transparent hover:bg-transparent font-medium rounded-lg text-sm pr-5 text-left inline-flex items-start dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                    {t("More Speeches")}
                                    <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor"
                                        viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd"
                                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                            clipRule="evenodd"></path>
                                    </svg>
                                </button>
                            </div> : ''
                        }
                    </div>
                    <div className="flex flex-row flex-wrap mb-6">
                        {search_results.resources.length > 0 && search.keywords.length > 0 && search_results.resources.some((node: Result) => node._source.type === 'resource' || node._source.type === 'report_flagship') ? (
                            <div style={{
                                display: search?.filter?.name !== 'All' || search_results.people.length > 0 && search_results.resources.some((node: Result) => node._source.type === 'resource' || node._source.type === 'report_flagship') ? "none" : "block"
                            }} className="flex w-full">
                                <h1 className="font-semibold uppercase text-sm">{t("Publications")}</h1>
                            </div>
                        ) : ''}

                        {search_results.resources.length > 0 && search.keywords.length > 0 ?
                            search_results.resources
                                .filter((node: Result) => node._source.type === 'resource' || node._source.type === 'report_flagship')
                                .slice(0, 3)
                                .map((node: Result, key) => {
                                    return (
                                        <>
                                            <div key={node._id}
                                                style={{ display: search?.filter?.name !== 'All' || search_results.people.length > 0 ? "none" : "block" }}
                                                className={'flex md:flex-col mb-4 pb-0 md:w-1/3'}
                                                dir={locale === 'ar' ? 'rtl' : 'ltr'}
                                            >
                                                <div className={'py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3'}>
                                                    <UnepImage
                                                        imageUrl={`${parseImageURL(node)}`}
                                                        nodeType={node._source.type}
                                                        alt={node._source.title}
                                                        style={{ height: search_results.resources.length > 0 ? '205px' : '' }}
                                                    />
                                                    <div className="my-3 uppercase flex md:flex-row">
                                                        <div className={'mr-2'}>
                                                            {(new Date(node._source.publication_date).toLocaleDateString('en-GB', options))}
                                                        </div>
                                                        {parseContentType(node) !== undefined && (
                                                            <>
                                                                <span className={'mr-2'}>|</span>
                                                                <div>
                                                                    {parseContentType(node)}
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>

                                                    <div className={'flex md:flex-row'}>
                                                        <div className={'w-100 md:w-full'}>
                                                            <div className={'text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75'}>
                                                                <a href={`https://www.unep.org${node._source.path}`}>
                                                                    {node._source.title}
                                                                </a>
                                                            </div>
                                                            <div dangerouslySetInnerHTML={{ __html: node._source.synopsis }} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    );
                                }) : ''}


                        {search_results.resources.length > 0 && search.keywords.length > 0 && search_results.resources.some((node: Result) => node._source.type === 'resource' || node._source.type === 'report_flagship') ?
                            <div className="flex w-full"
                                style={{ display: search?.filter?.name !== 'All' || search_results.people.length > 0 && search_results.resources.some((node: Result) => node._source.type !== 'resource') ? "none" : "block" }}
                                dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                                <button type="button" onClick={findReports}
                                    className="mb-6 py-4 text-blue-100 bg-transparent hover:bg-transparent font-medium rounded-lg text-sm pr-5 text-left inline-flex items-start dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                    {t("More Reports")}
                                    <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor"
                                        viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd"
                                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                            clipRule="evenodd"></path>
                                    </svg>
                                </button>
                            </div> : ''
                        }

                    </div>
                </>
            }

            {search_results.data.length > 0 ? search_results.data.map((node: Result) => {
                if (node._source.nid > 0) {
                    return (
                        <div
                            key={node._id}
                            className={"flex flex-col border-b mb-6 pb-6"}
                        >
                            <div className={"flex uppercase text-sm text-grey-200 pb-3"}
                                dir={locale === 'ar' ? 'rtl' : 'ltr'}
                            >
                                <div className={"mr-2"}>
                                    {new Date(
                                        node._source.type === "event_item"
                                            ? node._source.event_start_date
                                            : node._source.publication_date
                                    ).toLocaleDateString('en-GB', options)}
                                </div>
                                {parseContentType(node) !== undefined && (
                                    <>
                                        <span className={"mr-2"}>|</span>
                                        <div>{parseContentType(node)}</div>
                                    </>
                                )}
                            </div>

                            <div className={"flex flex-col-reverse md:flex-row"}>
                                <div className={"w-full md:w-9/12 pr-6"} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                                    <div
                                        className={
                                            "text-lg md:text-2xl font-bold leading-snug md:leading-8 pr-0 md:pr-6 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75"
                                        }
                                    >
                                        <a
                                            href={node._source.path ? `https://www.unep.org${node._source.path}` : `https://www.unep.org/node/${node._source.nid}`}
                                        >
                                            {node._source.title}
                                        </a>
                                    </div>
                                    <div dangerouslySetInnerHTML={
                                        {
                                            __html: nodebody(node)
                                        }
                                    } />
                                </div>

                                <div
                                    className={"w-full md:w-3/12 pb-3 md:py-0 md:ml-6 h-40 md:h-32 overflow-hidden"}
                                    dir={locale === 'ar' ? 'rtl' : 'ltr'}
                                >
                                    <UnepImage
                                        imageUrl={`${parseImageURL(node)}`}
                                        nodeType={node._source.type}
                                        alt={node._source.title}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                }
            }) : search_results.data.length > 0 ? '' :
                (!search.prefetch) ? <>
                    <h2 className="text-2xl italic font-medium text-gray-900 title-font mb-2">Searching for Results</h2>
                    <p className="leading-relaxed text-grey-200">Ensure all words are spelled correctly or try different keywords.</p>
                </> :
                    <>
                        <h2 className="text-2xl italic font-medium text-gray-900 title-font mb-2">
                            No Results Found</h2>
                        <p className="leading-relaxed text-grey-200">{`Please try another keyword.`}</p>
                        <p className="leading-relaxed text-grey-200">{`If you're searching for a keyword in another language, please make sure to toggle language version on top right.`}</p>
                    </>
            }
            {search_results.data.length > 0 &&
                <Pagination />
            }
        </div>
    )
}

export default SearchResults;
