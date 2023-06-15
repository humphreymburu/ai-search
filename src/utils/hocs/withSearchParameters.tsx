import {useRouter} from 'next/router';

/**
 * Transcribe URL query parameters into a state object.
 * 
 * @param Component 
 * @returns 
 */
export default function withSearchParameters(Component: any) {
    return function SearchInjected(props: JSX.IntrinsicAttributes) {
        const {query} = useRouter();

        // @ts-expect-error
        const filters: string[] = query.filter;

        const filtersArray = filters?.map((filter, key) => {
            if (key !== 0) {
                return filter.split('=')
            }
        }).filter((fltr) => fltr !== undefined)

        // @ts-expect-error
        const obj = Object.fromEntries(filtersArray)

        const propsWithParameters = {...props, ...{filterObject:obj}}

        // @ts-ignore
        return <Component {...propsWithParameters} />
    }
}
