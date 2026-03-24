import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Signin =  () => {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

     const [loading,setLoading] = useState("")
        const [error,setError] = useState("")
        const [success,setSuccess] = useState("")

        const navigate = useNavigate();
         const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait...")
        try {
            const formdata = new FormData();
            formdata.append("email",email)
            formdata.append("password",password)
            const response = await axios.post("https://taliafungo.alwaysdata.net/api/signin",formdata)
            if(response.data.success){
                setSuccess(response.data.success)
                setLoading("")   
            } else {
                setError(response.data.error)
            }




            
        } catch (error) {
            setError("an error occured")
        }
    }

    return (
        <div>
          <div className="row justify-content-center">
            <div className="col-md-6 card shadow m-2 p-4">
                <h1>Signin</h1>

                <form action="" onSubmit={handleSubmit}>
                    <input type='email' placeholder="Enter email" className="form-control" onChange={(e)=>setEmail (e.target.value)}/><br/>
                    <input type='password' placeholder="Enter password" className="form-control" onChange={(e)=>setPassword (e.target.value)}/><br/>
                    <input type='submit' value={loading? "log in...":"Sign in"} disabled={loading}/><br/>
                    <Link to='/signup' className='btn btn-link'>Don't have an account? sign up</Link>


                </form>
            </div>
          </div>

        </div>
    )
}
export default Signin