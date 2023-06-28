import { QueryBuilder } from "..";

type FilterObject = {
    keywords: string;
    langcode: string;
    tags?: string;
    main_tag?: string;
    topics?: string;
}


/**
 * Actual search query with a few hardcoded elements meant for this apecific application.
 * 
 * With a more settled DSL this will keep improving on readability and usability.
 */
const query = (filterObject: FilterObject) => {
    const tags = () => {
        if ('tags' in filterObject) {
            return filterObject.tags.split(',').map((tag) => {
                return {
                    match: {
                        'tags.id': tag
                    }
                }
            });
        }

        return [];
    }

    const mainTag = () => {
        if ('main_tag' in filterObject) {
            return filterObject.main_tag.split(',').map((tag) => {
                return {
                    match: {
                        'main_tag.id': tag
                    }
                }
            });
        }

        return [];
    }

    const main_topic = () => {
        if ('main_topic' in filterObject) {
            return filterObject.main_tag.split(',').map((tag) => {
                return {
                    match: {
                        'main_tag.id': tag
                    }
                }
            });
        }

        return [];
    }

    return QueryBuilder()
        .index('v5')
        .query({
            from: 0,
            size: 20,
            query: {
                bool: {
                    // minimum_should_match: 1,
                    must: [
                        {
                            multi_match: {
                                query: filterObject.keywords,
                                fields: [
                                    'title',
                                    'body',
                                    'tags.name',
                                    'speech_details.person_name',
                                    'topic.name',
                                ]
                            }
                        },
                        {
                            match: {
                                langcode: filterObject.langcode ?? 'en'
                            }
                        },
                        {
                            match: {
                                status: true,
                            }
                        },
                    ],
                    should: [
                        //...tags(),
                        ...mainTag()
                    ]
                }
            }
        })
        .query({
            from: 0,
            size: 20,
            query: {
                bool: {
                    must: [
                        {
                            match: {
                                body: 'keywords' in filterObject ? filterObject.keywords : ''
                            }
                        }
                    ]
                }
            }
        })
        .build();
}

export { query as UnepSearchQuery };