import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Adddrugs = () => {
  const [product_name,setProductName] = useState("")
  const[product_description,setProductDescription] = useState("")
  const[product_cost,setProductCost] = useState("")
  const[product_photo,setProductPhoto] = useState("")

const[loading,setLoading] = useState("")
const[error,setError] = useState("")
const[success,setSuccess] = useState("")


  const formData = new FormData();
   formData.append("product_name",product_name)
   formData.append("product_description",product_description)
   formData.append("product_cost",product_cost)
   formData.append("product_photo",product_photo)
 const handleSubmit =async (e) =>{
  e.preventDefault()
  setLoading("please wait ...")
  try {
   const response = await axios.post("https://taliafungo.alwaysdata.net/api/add_product",formData)
   setSuccess(response.data.success)
   setLoading("")    
  } catch (error){
    setError(error.message)

  }
}
  return (
    <div className="row justify-content-center">
      <div className='col-md-6 card shadow m-2 p-4'>
        <h1>Add drugs</h1>
        <nav>
          <Link to='/getdrugs' className='btn btn-link'>Get drugs</Link>
        </nav>
        <form onSubmit={handleSubmit}>
          <input 
          type='text' 
          placeholder='Enter Product_name' 
          className='form-control'
          onChange={(e)=>setProductName(e.target.value)}
          required/><br/>
          <textarea
           placeholder='Enter Product_description' 
           className='form-control'
           onChange={(e)=>setProductDescription(e.target.value)}
           required></textarea><br/>
            <input type='number'
           placeholder='Enter Product_cost' 
           className='form-control'
           onChange={(e)=>setProductCost(e.target.value)}
           required/><br/>
           <input 
          type='file'  
          className='form-control'
          onChange={(e)=>setProductPhoto(e.target.files[0])}
          required/><br/>
          <input 
          type="submit" 
          className='btn btn-primary'/>

          

        </form>

      </div>
    </div>
  )
}

export default Adddrugs