import "./EmptyCartView.css"
import {Link} from "react-router-dom"
const EmptyCartView=()=>{
    return(
        <div className="cart-empty-view-container ">
            <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png" alt="cart" className="cart-empty-image"/>
            <h1 className="cart-empty-heading">Your Cart is Empty</h1>
            <Link to="/products">
                <button className="shop-now-btn ">Shop Now</button>
            </Link>
        </div>
    )

}

export default EmptyCartView
