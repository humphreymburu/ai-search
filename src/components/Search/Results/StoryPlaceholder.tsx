import Image from 'next/image';
import { ReactElement } from 'react';
import story_one from '../../../../public/static/images/placeholder_stories/story_one.jpg';
import story_two from '../../../../public/static/images/placeholder_stories/story_two.jpg';
import story_three from '../../../../public/static/images/placeholder_stories/story_three.jpg';
import story_four from '../../../../public/static/images/placeholder_stories/story_four.jpg';

interface placeholder {
 alt: string;
}

function StoryPlaceholder({alt}): ReactElement {
    const placeholderImages = [
        story_one,
        story_two,
        story_three,
        story_four,
    ];

    const sourceImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)]

    return (
        <Image
            src={sourceImage}
            alt={alt}
            width="350px"
            height="300px"
            layout="responsive"
            className='object-center w-full'
        />
    )
}

export default StoryPlaceholder;