import "./ProductCard.css"
import {Link} from "react-router-dom"
const ProductCard=(props)=>{
    const {productData}=props
    const {title,brand,imageUrl,rating,price,id}=productData
    return(
        <Link to={`/products/${id}`} className="product-item">
            <img src={imageUrl} alt="product" className="product-image"/>
            <h3 className="title">{title}</h3>
            <p className="brand-name">by {brand}</p>
            <div className="product-details">
                <p className="price">₹ {price}</p>
                <div className="rating-container">
                    <p className="rating">{rating}</p>
                    <img src="https://assets.ccbp.in/frontend/react-js/star-img.png" alt="star" className="star"/>
                </div>
            </div>
        </Link>
    )

}

export default ProductCard