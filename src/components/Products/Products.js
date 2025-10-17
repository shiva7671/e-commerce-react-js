import "./Products.css"
import PrimeDealsSection from "../PrimeDealsSection/PrimeDealsSection.js"
import AllProductsSection from "../AllProductsSection/AllProducts.js"
const Products=()=>{

    return(
        <>
            <div className="product-sections">
                <PrimeDealsSection/>
                <AllProductsSection/>
            </div>
        </>

    )
}

export default Products