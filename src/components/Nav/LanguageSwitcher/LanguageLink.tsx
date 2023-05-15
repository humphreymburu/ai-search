import React from 'react';
import Link from 'next/link'

type LinkProps = {
    name: string;
    href: string;
};

function LanguageLink({href, name}:LinkProps) {
    return (
        <li>
            <Link
                href={href}
                locale={false}
                className={`px-5 pt-1 block mx-auto hover:bg-darkgray`}>
                {name}
            </Link>
        </li>
    );
}

export default LanguageLink;
