import "./AllProducts.css"
import {Component} from "react"
import ProductCard from "../ProductCard/ProductCard.js"
import ProductsHeader from "../ProductsHeader/ProductsHeader.js"
import Cookies from "js-cookie"
import {ThreeDots} from "react-loader-spinner"

const sortbyOptions=[
    {
    optionId:"PRICE_HIGH",
    displayText:"Price(High-Low)",
    },
    {
        optionId:"PRICE_LOW",
        displayText:"Price(Low-high)"
    }
]
class AllProductsSection extends Component{
    state={productsList:[],isLoading:true,activeOptionId:sortbyOptions[0].optionId}


    componentDidMount(){
        this.getProducts()

    }
    getProducts=async()=>{
        const {activeOptionId}=this.state
        const apiUrl=`https://apis.ccbp.in/products?sort_by=${activeOptionId}`
        const jwtToken=Cookies.get("jwt_token")
        const options={
            method:"GET",
            headers:{
                Authorization:`Bearer ${jwtToken}`
            },
        }
        const response=await fetch(apiUrl,options)
        if (response.ok===true){
            const fetchedData=await response.json()
            const updatedData=fetchedData.products.map((product)=>({
                title:product.title,
                brand:product.brand,
                price:product.price,
                id:product.id,
                imageUrl:product.image_url,
                rating:product.rating,

            }))
            this.setState({productsList:updatedData,isLoading:false})
        }
    }

    updateActiveOptionId=(activeOptionId)=>{
        this.setState({activeOptionId},this.getProducts)
    }

    renderProductsList=()=>{
        const {productsList,activeOptionId}=this.state
        return(
            <div className="products-list-container">
                <ProductsHeader sortbyOptions={sortbyOptions} activeOptionId={activeOptionId} updateActiveOptionId={this.updateActiveOptionId}/>
                <ul className="products-list">
                    {productsList.map((product)=>(
                        <ProductCard productData={product} key={product.id}/>
                    ))}
                </ul>
            </div>
        )
    }
    renderLoader=()=>(
        <div className="loader">
            <ThreeDots type="ThreeDots" color="#0b69ff" height={50} width={50}/>
        </div>
    )
    render(){
        const {isLoading}=this.state
        return(
            <>
                {isLoading ? this.renderLoader():this.renderProductsList()}
            </>
        )
    }

}

export default AllProductsSection