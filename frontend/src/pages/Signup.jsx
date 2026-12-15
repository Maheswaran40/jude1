
import axios from "axios"
import { useState } from "react"
function Signup() {
      let url = "http://localhost:3000/api"

      let [userName,setUserName] = useState("")
      let [userEmail,setUserEmail] = useState("")
      let [userPass,setUserPass] = useState("")

    async function signupFun(e) {
        e.preventDefault()
         try {
            let res = await axios.post(`${url}/adduser`, {
                userName: userName,
                userEmail: userEmail,
                userPass: userPass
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
        
        <form onSubmit={signupFun}>
            <input type="text" placeholder="username" onChange={(e)=>setUserName(e.target.value)}/>
            <input type="email" placeholder="email" onChange={(e)=>setUserEmail(e.target.value)}/>
            <input type="password" placeholder="password" onChange={(e)=>setUserPass(e.target.value)}/>
            <input type="submit" value="signup" />
        </form>

    </>
  )
}

export default Signup