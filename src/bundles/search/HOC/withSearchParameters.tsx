import {useRouter} from 'next/router';

/**
 * Transcribe URL query parameters into a state object.
 * 
 *  This works with both NextJS pages and any other React component. within the app.
 * 
 * @param Component 
 * @returns 
 */
export default function withSearchParameters(Component: React.ComponentType<any>) {
    return function SearchInjected(props:any) {
        const router = useRouter();

        // @ts-expect-error
        const filters: string[] = router.query.filter;

        const filtersArray = filters?.map((filter, key) => {
            if (key !== 0) {
                return filter.split('=')
            }
        }).filter((fltr) => fltr !== undefined)

        // @ts-expect-error
        const obj = Object.fromEntries(filtersArray)

        const propsWithParameters = {...props, ...{filterObject:obj, router}}

        // @ts-ignore
        return <Component {...propsWithParameters} />
    }
}
