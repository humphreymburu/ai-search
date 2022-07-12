import Image from 'next/image'
import placeholderImage from '@unep/components/Search/Results/placeholder.jpg'
const  Placeholder = (props) => {
    return (
        <Image
            src={placeholderImage}
            alt="placeholder"
            width="350px"
            height="300px"
            layout="responsive" 

        />
    )
}

export default Placeholder;