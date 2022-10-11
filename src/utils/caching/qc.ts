/**
 * Utility code for handling query result caching
 *
 * @todo document this in docusaurus
 * @author bernard.nandwa@un.org
 * @copyright 2022
 * @licence MIT
 */

/**
 * Hash the query string to a base64 string
 */
export const hashQuery = (query) => {
    const buff = new Buffer(query);

    return buff.toString('base64');
}
