import {useParams} from 'react-router-dom'
import ProductItemDetails from './ProductItemDetails'

const ProductItemDetailsWrapper = () => {
    const {id} = useParams()
    return <ProductItemDetails id={id} />
}

export default ProductItemDetailsWrapper
