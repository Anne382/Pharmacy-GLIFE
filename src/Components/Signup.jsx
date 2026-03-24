import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
    const [username,setUsername] = useState("")
    const [email,setEmail] = useState("")
    const [phone,setPhone] = useState("")
    const [password,setPassword] = useState("")

    const [loading,setLoading] = useState("")
    const [error,setError] = useState("")
    const [success,setSuccess] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait...")
        try {
            const formdata = new FormData();
            formdata.append("username",username)
            formdata.append("email",email)
            formdata.append("phone",phone)
            formdata.append("password",password)
            const response = await axios.post("https://taliafungo.alwaysdata.net/api/signup",formdata)
            setSuccess(response.data.success)
            setLoading("")




            
        } catch (error) {
            setError("an eror occured")
        }
    }



  return (
    <div>
        <div className='row justify-content-center'>
            < div className='col-md-6 card shadow m-2 p-4'>
                <h1 className='text'>SIGNUP</h1>
                {loading}
                {error}
                {success}
                <form action="" onSubmit={handleSubmit}>
                    <input type="text" placeholder='Enter username' className='form-control' onChange={(e)=>setUsername (e.target.value)}/><br/>
                    <input type="email" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail (e.target.value)}/><br/>
                    <input type="tel" placeholder='Enter phone ' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br/>
                    <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword (e.target.value)}/><br/>
                    <input type="submit" value={loading? "new account...":"Signup"} disabled={loading} className='btn btn-danger w-20' /><br/>

                    <Link to='/signin' className='btn btn-link'>Have an account? sign in</Link>

                </form>
            </div>
        </div>
    </div>
  )
}

export default Signup