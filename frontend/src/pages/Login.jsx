import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"
function Login() {

      let url = "http://localhost:3000/api"
    
          let [userEmail,setUserEmail] = useState("")
          let [userPass,setUserPass] = useState("")
    
        async function loginFun(e) {
            e.preventDefault()
             try {
                let res = await axios.post(`${url}/login`, {
                    userEmail: userEmail,
                    userPass: userPass
                }, {
                withCredentials: true
            })
    
                alert("Register Successful")
                console.log(res.data)
    
            } catch (error) {
                console.log(error)
                alert("Registration Failed")
            }
        }
  


  return (
    <>
        <form onSubmit={loginFun}>
            <input type="email" placeholder="email" onChange={(e)=>setUserEmail(e.target.value)}/>
            <input type="password" placeholder="password" onChange={(e)=>setUserPass(e.target.value)}/>
            <input type="submit" value="login" />
        </form>


        <Link to={"/signup"}>signup</Link>
    </>
  )
}

export default Login