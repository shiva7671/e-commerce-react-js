import CartItem from '../CartItem/CartItem.js'
import CartContext from "../../context/CartContext.js"

import './CartListView.css'


const CartListView = () => (
    <CartContext.Consumer>
        {value=>{
            const {cartList}=value
            return(
                <ul className="cart-list">
                    {cartList.map(eachCartItem => (
                    <CartItem key={eachCartItem.id} cartItemDetails={eachCartItem} />
                    ))}
                </ul>
            )
        }}
    </CartContext.Consumer>
)

export default CartListView