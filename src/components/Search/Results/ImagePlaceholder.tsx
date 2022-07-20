import Image from 'next/image';
import { ReactElement } from 'react';

type placeholderProps =  {
    alt: string;
    contentType: string;
}

/**
 * Get image placeholders
 */
const getPlaceholders = (contentType: string) => {
    if (contentType === 'resource') {
        return '/static/images/placeholders/resources/placeholder.jpg'
    }

    if (contentType !== 'resource') {
        const sourceImage = Math.floor(Math.random() * 8)

        return `/static/images/placeholders/stories/${sourceImage}.jpg`
    }

    return '';
}

function ImagePlaceholder({alt, contentType}: placeholderProps): ReactElement {
    return (
        <Image
            src={getPlaceholders(contentType)}
            alt={alt}
            width="350px"
            height="300px"
            layout="responsive"
            className='object-center w-full'
        />
    )
}

export default ImagePlaceholder;
