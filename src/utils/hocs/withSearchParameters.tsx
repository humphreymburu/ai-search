import { useRouter } from 'next/router'
import {NextPageContext} from "next";
import {isLegacyUrl, urlToSearchTerms} from "@unep/utils/router";

export default function withSearchParameters(Component:any) {
    return function SearchInjected(props: JSX.IntrinsicAttributes) {
        const router = useRouter();

        const paramsExist = () => {
            return Object.keys(router.query).length > 0;
        }

        if (paramsExist()) {
            // Check if parameters match with new spec i.e. ?q="{"keywords":"brown","offset":2,"country":"kenya"}"
            const isOldURL = isLegacyUrl(router.query);

            // if (isOldURL) {
            //      // console.log('Yes')
            //     // Parse into new format
            //     // console.log(urlToSearchTerms(router.asPath))
            //
            // } else {
            //     console.log('No')
            // }
        }

        // @ts-ignore
        return <Component {...props} />
    }
}
