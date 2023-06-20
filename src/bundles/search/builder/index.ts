/**
 * V2 of the query builder.
 * 
 * Composable and built around msearch
 */
class OpensearchQueryBuilder {
    private targetIndex: string = "v2";

    private queryBody: any = [];
    
    constructor() {
    }

    build() {
        return {
            body: this.queryBody
        };
    }

    index(index: string) {
        this.targetIndex =  index;

        return this;
    }

    /**
     * Composable element for msearch
     */
    query(query: SearchBaseQuery) {
        this.queryBody.push({ index: this.targetIndex, search_type: "query_then_fetch" });
        this.queryBody.push(query);
        return this;
    }
}

// Boolean queries for everything
export interface SearchBaseQuery {
    from: number;
    size: number;
    query: OpenSearchQuery;
}

export interface OpenSearchQuery {
    [key: string]: OpenSearchBoolQuery;
}

export type OpenSearchBoolQuery = {
    must?: OpensearchFullTextQuery[] 
    must_not?: OpensearchFullTextQuery[];
    should?: OpensearchFullTextQuery[];
    filter?: OpensearchFullTextQuery[];
    minimum_should_match?: number;
}

export type OpensearchFullTextQuery = {
    match?: OpenSearchMatchQuery;
    multi_match?: OpenSearchMultiMatchQuery;
}

export type OpenSearchMatchQuery = {
    [key: string]: string | number | boolean;
}

export type OpenSearchMultiMatchQuery = {
    query: string;
    fields: string[];
    type?: "best_fields" | "most_fields" | "cross_fields" | "phrase" | "phrase_prefix";
    prefix_length?: number;
    minimum_should_match?: string;
}

export type OpensearchFullTextQueryTypes = "match" | "match_phrase" | "match_phrase_prefix" | "common" | "multi_match" | "query_string" | "simple_query_string";

export function QueryBuilder() {
    return new OpensearchQueryBuilder();
}