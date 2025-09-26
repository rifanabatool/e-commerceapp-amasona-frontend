import { Box, Button, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Admin from './Admin'

const Add = () => {
  var[input,setinput]=useState({ProductName:"",Price:"",Description:"",Image:""})
 var navigate=useNavigate()
 var location=useLocation()
 console.log("loc",location.state)

  const inputHandeler=(e)=>{  
    setinput({...input,[e.target.name]:e.target.value})
    console.log(input)
  }

  useEffect(()=>{
    if(location.state !== null){
      setinput({
        ...input,
        ProductName:location.state.val.ProductName,
        Price:location.state.val.Price,
        Description:location.state.val.Description,
        Image:location.state.val.Image,
      })
    }
  },[])

  const addHandler=()=>{
     if(location.state !== null){
      axios.put("http://localhost:3004/update/"+location.state.val._id,input)
    .then((res)=>{
      console.log(res.data.message)
      alert(res.data.message)
    
     })
    }
     else{
      axios.post("http://localhost:3004/add",input)
    .then((res)=>{
      console.log(res.data.message)
      alert(res.data.message)
     
    })
     }
  }

  return (
    <div><br /><br />
         <Admin/>
      <Box p={4} textAlign="center">
              <Typography variant="h5" mb={2}
              sx={{ fontWeight: "bold"}}>
                Add Product
              </Typography> 
            </Box>
            <Box p={2} textAlign="center">
        <TextField variant='outlined' label="Product Name"
        name="ProductName" value={input.ProductName} onChange={inputHandeler} /><br /><br />

          <TextField variant='outlined' label="Description"
          name="Description" value={input.Description} onChange={inputHandeler}/><br /><br />

           <TextField variant='outlined' label="Price"
         name="Price" value={input.Price} onChange={inputHandeler}/><br /><br />

           <TextField variant='outlined' label="Image" size='Large'
           name="Image" value={input.Image} onChange={inputHandeler}/><br /><br />
        <Link to='/view'>
        <Button
         variant="contained"
         size=""
         
         onClick={addHandler}
          sx={{
            backgroundColor: '#FFA500',
            color: '#000000ff',
            fontWeight: 'bold',
            width:'30',
            borderRadius: '30px',
            textTransform: 'none',
            '&:hover': {
             backgroundColor: '#e69500', // darker orange on hover
            },
          }}
         >
         Add
         </Button>
         </Link>
        </Box>
    </div>
  )
}

export default Add