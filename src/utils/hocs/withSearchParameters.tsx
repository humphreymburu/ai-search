import {useRouter} from 'next/router';
import {isLegacyUrl, paramUpdater, urlToSearchTerms} from "@unep/utils/router";

export default function withSearchParameters(Component: any) {
    return function SearchInjected(props: JSX.IntrinsicAttributes) {
        const router = useRouter();

        const paramsExist = () => {
            return Object.keys(router.query).length > 0;
        }

        if (paramsExist()) {
            // Check if parameters match with new spec i.e. ?q="{"keywords":"brown","offset":2,"country":"kenya"}"
            const isOldURL = isLegacyUrl(router.query);

            if (isOldURL) {
                // Parse into new format
                const newFormat = paramUpdater(urlToSearchTerms(router.asPath))

                if (typeof window !== "undefined") {
                    console.log('Not SSR')
                    router.push({
                            pathname: `/resources`,
                            query: {
                                q: `${newFormat}`
                            },
                        },
                        undefined,
                        {
                            shallow: true
                        }
                    )
                }

            } else {
                if (typeof window !== "undefined") {
                    console.log('Not SSR')
                    // router.push('/res',) // shallow redirect
                }

                console.log('New URL')
            }
        }

        // @ts-ignore
        return <Component {...props} />
    }
}
