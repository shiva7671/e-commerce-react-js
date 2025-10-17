import {Component} from "react"
import "./LoginForm.css"
import withNavigation from "./withNavigation.js"
import Cookies from "js-cookie"
import {Navigate} from "react-router-dom"
class LoginForm extends Component{
    state={
        username:"",
        password:"",
        showSubmitError:false,
        errorMsg:""
    }
    //accessing username and password
    onChangeUsername=(event)=>{
        this.setState({username:event.target.value})
    }
    onChangePassword=(event)=>{
        this.setState({password:event.target.value})
    }

    //On Submit Failure
    onSubmitFailure(errorMsg){
        this.setState({showSubmitError:true,errorMsg})
    }

    //On Submit Success form
    onSubmitSuccess=(jwtToken)=>{
        const {navigate}=this.props
        navigate("/",{replace:true})
        Cookies.set("jwt_token",jwtToken,{expires:30})
    }

    //Submitting form
    submitForm=async(event)=>{
        event.preventDefault()

        //preparing Request Object
        const {username,password}=this.state
        const userDetails={username,password}

        //Adding options

        const url="https://apis.ccbp.in/login"
        const options={
            method:"POST",
            body:JSON.stringify(userDetails)
        }

        //server Response
        const response=await fetch(url,options)
        const data=await response.json()

        if (response.ok===true ){
            this.onSubmitSuccess(data.jwt_token)
        }
        else{
            this.onSubmitFailure(data.error_msg)
        }
    }
    //render or creating username and password input box
    renderOnUsername=()=>{
        const {username}=this.state
        return(
            <>
                <label htmlFor="userName" className="label">USERNAME</label>
                <input type="text" className="input-box" id="userName" value={username} onChange={this.onChangeUsername}/>
            </>
        )
    }
    renderOnPassword=()=>{
        const {password}=this.state
        return(
            <>
                <label htmlFor="password" className="label">PASSWORD</label>
                <input type="password" className="input-box" id="password" value={password} onChange={this.onChangePassword}/>
            </>
        )
    }
    render(){
        const {showSubmitError,errorMsg}=this.state
        const jwtToken=Cookies.get("jwt_token")
        if (jwtToken!==undefined){
            return <Navigate to="/" replace/>

        }
        return(
            <div className="div-container">
                <img src="https://t4.ftcdn.net/jpg/04/60/71/01/240_F_460710131_YkD6NsivdyYsHupNvO3Y8MPEwxTAhORh.jpg" className="login-image" alt="login-image"/>
                <form className="form-container" onSubmit={this.submitForm}>
                    <img src="https://res.cloudinary.com/dykeae34v/image/upload/v1753958309/Screenshot_2025-07-31_160652_o4ulgy.png" className="form-brand-image" alt="formimage"/>
                    <div className="user-name">{this.renderOnUsername()}</div>
                    <div className="pass-word">{this.renderOnPassword()}</div>
                    {showSubmitError && <p className="error-msg">*{errorMsg}</p>}
                    <button type="submit" className="login-button">Login</button>
                </form>
            </div>
        )
    }
}

export default withNavigation(LoginForm)