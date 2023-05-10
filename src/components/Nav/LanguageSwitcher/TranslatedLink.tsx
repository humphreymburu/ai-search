import { useRouter } from 'next/router'
import Link from 'next/link'


const pathTranslations = {
    es: {
        '/beta/resources': '/beta/recursos'
    },
    fr: {
        '/beta/resources': '/beta/Ressources'
    }
}

const TranslatedLink = ({ href, children }) => {

    const router = useRouter();

    const locale:string  = router.locale!;

    const translatedPath = pathTranslations[locale]?.[href]
    // Set `as` prop to change displayed URL in browser
    const as = translatedPath ? `/${locale}${translatedPath}` : undefined

    return (
        <Link href={href} as={as} legacyBehavior>
            {children}
        </Link>
    );
}

export default TranslatedLink