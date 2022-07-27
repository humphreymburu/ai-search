import React, {useEffect, useState} from "react";
import Image from 'next/image';

type UnepImageProps = {
    imageUrl: string;
    nodeType: string;
    alt: string;
    width?: string;
    height?: string;
}

const getPlaceholders = (contentType: string) => {
    if (['resource','report_flagship'].includes(contentType)) {
        return 'https://cdn.unenvironment.org/default_images/resources/placeholder.jpg'
    }

    const sourceImage = Math.floor(Math.random() * 8)

    return `https://cdn.unenvironment.org/default_images/stories/${sourceImage}.jpg`
}

function UnepImage({imageUrl,nodeType, alt, width, height}: UnepImageProps) {
    const [hasError, setImageError] = useState<boolean>(false);

    useEffect(() => {
        if (imageUrl === '') {
            setImageError(true)
        }
    }, [imageUrl])


    return (
        <>
            {imageUrl === '' &&
                <Image
                    src={getPlaceholders(nodeType)}
                    alt={alt}
                    width={width ? width : "350px"}
                    height={height ? height : "300px"}
                    layout="responsive"
                    className='w-full object-cover'
                />
            }

            {imageUrl !== '' &&
                <Image
                    src={hasError ? getPlaceholders(nodeType) : imageUrl }
                    alt={alt}
                    width={width ? width : "350px"}
                    height={height ? height : "300px"}
                    layout="responsive"
                    className='w-full object-cover'
                    onError={() => setImageError(true)}
                />
            }
        </>

    )
}

export default UnepImage;
