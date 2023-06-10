/**
 * V2 of the query builder.
 * 
 * Composable and built around msearch
 */
export class OpensearchQueryBuilder {
    private _query: any = {
        index: process.env.OPENSEARCH_SEARCH_INDEX as string,
        body: []
    }
    
    constructor() {
    }

    async build() {
        return this._query;
    } 
}