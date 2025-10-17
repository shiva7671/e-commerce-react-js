import "./ProductsHeader.css"
import { BsFilterRight } from "react-icons/bs";
const ProductsHeader=(props)=>{
    const {sortbyOptions,activeOptionId,updateActiveOptionId}=props
    const onChangeSortby=(event)=>{
        updateActiveOptionId(event.target.value)
    }

    return(
        <div className="productsHeader">
            <h1 className="product-list-heading">All Products</h1>
            <div className="sort-by-container">
                <BsFilterRight />
                <h1 className="sort-by">Sort-by</h1>
                <select className="sort-bu-select" value={activeOptionId} onChange={onChangeSortby}>
                    {sortbyOptions.map((eachOption)=>(
                        <option key={eachOption.optionId}
                        value={eachOption.optionId}
                        className="select-option">
                            { eachOption.displayText}
                        </option>

                    ))}
                </select>
            </div>
        </div>
    )
}

export default ProductsHeader