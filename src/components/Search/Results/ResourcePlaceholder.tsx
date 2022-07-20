import Image from 'next/image';
import { ReactElement } from 'react';
import resource from '../../../../public/static/images/placeholder_resources/placeholder.jpg'


interface placeholder {
    alt: string;
}

function ResourcePlaceholder({alt}): ReactElement {

    return (
        <Image
            src={resource}
            alt={alt}
            width="350px"
            height="300px"
            layout="responsive"
            className='object-center w-full'
        />
    )
}

export default ResourcePlaceholder;