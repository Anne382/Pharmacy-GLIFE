import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const MpesaPayment = () => {
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")
  const{product} = useLocation().state || {};
  const[phone,setPhone] = useState("")
// image url 
  const img_url = "https://taliafungo.alwaysdata.net/static/images/"
  // function to make payment 
  const handleSubmit = async(e)=>{
     e.preventDefault()
     setLoading("please wait us we process the transaction...")
     try{
      // retrieve user and product details 
       const formData = new FormData();
       formData.append("phone",phone)
       formData.append("amount",product.product_cost)
      //  adding base url 
      const response = await axios.post("https://modcom2026.alwaysdata.net/api/mpesa_payment",formData)
      setSuccess(response.data.message)
      setLoading("")
     }catch(error){
      setError(error.message)

     }
  }
  return (
    <div  className='row justify-content-center mt-2'>
      <h3>LIPA NA MPESA</h3>
      {phone}
      {success}
      {error}
      {/* mpesa pyment body  */}
      <div className='col-md-6 card shadow mb-2' >
        <img src={img_url+product.product_photo} alt={product.product_photo} />
        <div>
          <h5>product Name:{product.product_name}</h5>
          <p>product cost:{product.product_cost}</p>
          <form action=""onSubmit={handleSubmit}>
            <input type="tel"
            placeholder='Enter phone number'
            className='form-control' 
            onChange={(e)=> setPhone(e.target.value)}/>
            <button className='btn btn-dark m-2'>Make Payment</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default MpesaPayment