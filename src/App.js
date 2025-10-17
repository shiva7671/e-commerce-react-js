import './App.css';
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import LoginForm from "./components/LoginForm/LoginForm.js"
import Header from "./components/Header/Header.js"
import Home from "./components/Home/Home.js"
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.js"
import Products from "./components/Products/Products.js"
//import ProductItemDetails from "./components/ProductItemDetails/ProductItemDetails.js"
import Cart from "./components/Cart/Cart.js"
import NotFound from "./components/NotFound/NotFound.js"
import CartContext from "./context/CartContext.js"
import ProductItemDetailsWrapper from "./components/ProductItemDetails/ProductItemDetailsWrapper.js"
import {Component} from "react"

class App extends Component{
  state={cartList:[]}
  addCartItem=(product)=>{
    this.setState(prevState=>({
      cartList:[...prevState.cartList,product]
    }))
  }
  deleteCartItem=()=>{}
  render(){
    const {cartList}=this.state
    return(
      <BrowserRouter>
        <CartContext.Provider value={{cartList,
          addCartItem:this.addCartItem,
          deleteCartItem:this.deleteCartItem
        }}>
          <Header/>
          <Routes>
            <Route exact path="/login" element={<LoginForm/>}/>
            <Route exact path="/login" element={<Navigate to="/login"/>}/>
            <Route exact path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
            <Route exact path="/products" element={<ProtectedRoute><Products/></ProtectedRoute>}/>
            <Route exact path="/products/:id" element={<ProtectedRoute><ProductItemDetailsWrapper/></ProtectedRoute>}/>
            <Route exact path="/cart" element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
            <Route exact path="*" element={<NotFound/>}/>
          </Routes>
        </CartContext.Provider>
      </BrowserRouter>
    )
  }
}
export default App;
