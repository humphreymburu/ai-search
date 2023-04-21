import React, {useEffect, useState} from "react";
import Image from 'next/image';

type UnepImageProps = {
    imageUrl: string;
    nodeType: string;
    alt: string;
    width?: string;
    height?: string;
    style?: React.CSSProperties;
}

const getPlaceholders = (contentType: string) => {
    if (['resource', 'report_flagship'].includes(contentType)) {
        return 'https://cdn.unenvironment.org/default_images/resources/placeholder_unep.jpg'
    }

    //const sourceImage = Math.floor(Math.random() * 8)
    return `https://cdn.unenvironment.org/default_images/stories/placeholder_unep.jpg`
}

function UnepImage({imageUrl,nodeType, alt, width, height, style}: UnepImageProps) {
    const [hasError, setImageError] = useState<boolean>(false);

    useEffect(() => {
        if (imageUrl === '') {
            setImageError(true)
        }
    }, [imageUrl])


    return (
        <>
            {imageUrl === '' &&
                <img
                    src={getPlaceholders(nodeType)}
                    alt={alt}
                    width={width ? width : "350px"}
                    height={height ? height : "300px"}
                    className='w-full object-cover'
                    style={style}
                />
            }

            {imageUrl !== '' &&
                <img
                    src={hasError ? getPlaceholders(nodeType) : imageUrl }
                    alt={alt}
                    width={width ? width : "350px"}
                    height={height ? height : "300px"}
                    className='w-full object-cover'
                    onError={() => setImageError(true)}
                    style={style}
                />
            }
        </>

    )
}

export default UnepImage;
