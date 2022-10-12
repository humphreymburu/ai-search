/**
 * Utility code for handling query result caching
 *
 * @todo document this in docusaurus
 * @author bernard.nandwa@un.org
 * @copyright 2022
 * @licence MIT
 */
import {createClient} from 'redis';
import NodeCache from "node-cache";

/**
 * Hash the query string to a base64 string
 */
export const hashQuery = (query) => {
    const buff = new Buffer(JSON.stringify(query));

    return buff.toString('base64');
}

/**
 * In local dev environments, we use the node-cache driver.
 *
 * To prevent having to do the initialization elsewhere, the value returned is of the driver.
 */


export const getCachedValue = async (key) => {
    // Get the driver
    // const client = await initDriver().connect();
    //
    // console.log(client)
    const client = createClient({
        url: process.env.REDIS_URL || 'redis://localhost:6379'
    });

    await client.connect();

    const cachedItem = client.get(key);

    await client.quit()

    // Now that we have the driver we check if the value exists
    // @ts-ignore
    return cachedItem;
}

export const cacheResults = async (key, results) => {
    const client = createClient({
        url: process.env.REDIS_URL || 'redis://localhost:6379'
    });

    // Get the driver
    await client.connect();

    // Now that we have the driver we check if the value exists
    // @ts-ignore
    await client.set(key, JSON.stringify(results), 'EX', 3600);

    await client.quit()
}
