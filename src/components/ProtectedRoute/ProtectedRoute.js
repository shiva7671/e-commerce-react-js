import {Navigate} from "react-router-dom"
//import Home from "../Home/Home.js"
import Cookies from "js-cookie"
const ProtectedRoute=({children})=>{
    const jwtToken=Cookies.get("jwt_token")
    if (jwtToken===undefined){
        return <Navigate to="/login"/>
    }
    return (children)
}

export default ProtectedRoute