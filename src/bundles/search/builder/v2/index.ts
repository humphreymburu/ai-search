import { QueryBuilder } from "..";



/**
 * Actual search query with a few hardcoded elements meant for this apecific application.
 * 
 * With a more settled DSL this will keep improving on readability and usability.
 */
const query = (keywords: string, langcode: string) => QueryBuilder()
    .index('v2')
    .query({
        from: 0,
        size: 20,
        query: {
            bool: {
                must: [
                    {
                        multi_match: {
                            query: keywords,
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
                            langcode
                        }
                    },
                    {
                        match: {
                            status: true,
                        }
                    },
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
                            body: keywords
                        }
                    }
                ]
            }
        }
    })
    .build();

export { query as UnepSearchQuery };