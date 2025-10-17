import "./Home.css"
import {Link} from "react-router-dom"
const Home=()=>{
    return(
        <div className="outside">
            <div className="text-container">
                <h1>seeds,Pesticides and Fertilizers</h1>
                <p>
                    Seeds are the foundation of healthy crops, providing the genetic material for growth and yield. Pesticides help protect plants from harmful insects and diseases, ensuring better productivity. Fertilizers supply essential nutrients to the soil, promoting robust plant development and higher harvests.
                </p>
                <Link to="/products">
                    <button className="button">Shop Now</button>
                </Link>
            </div>
            <div className="image-container">
                <img src="https://res.cloudinary.com/dykeae34v/image/upload/v1753962951/3467446_sepqls.jpg" className="home-image" alt="homeimage"/>
            </div>
        </div>
    )
}
export default Home