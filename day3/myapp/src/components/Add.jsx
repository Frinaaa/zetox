import { Button, Table, TableBody, TableContainer, TableHead, TableRow, TextField } from '@mui/material'
import axios, { Axios } from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var [input, setinput] = useState({ Name: "", Age: "", Dept: "", Sal: "" })
  var navigate = useNavigate()
  var location= useLocation()
  console.log(location.state)
  
 
  
  const inputHandler = (e) => {
    setinput({ ...input, [e.target.name]: e.target.value })
    console.log(input)
  }
  const submitHandler=()=>{
    if (location.state !== null)
    {
      //update
      axios.put('http://localhost:3004/update/' + location.state.value._id, input)
        .then((res) => {
          alert(res.data)
          navigate('/View')
      })
    }
    else {

      axios.post("http://localhost:3004/Add", input)
        .then((res) => {
          alert(res.data)
          navigate("/Add")
        })
    }
  }
  if (location.state !== null) {
    
    useEffect(() => {
      setinput({
        ...input,
        Name: location.state.value.Name,
        Age: location.state.value.Age,
        Dept: location.state.value.Dept,
        Sal: location.state.value.Sal
      })
    }, [])
  }
  return (
      <div>
          <h1>Register </h1>
      <TextField label="Name" variant="standard" type="text"
        name="Name"
        value={input.Name}
        onChange={inputHandler}>
       </TextField><br /><br />
      <TextField label="Age" variant="standard" type="text"
        name='Age' value={input.Age}
        onChange={inputHandler}>
      </TextField><br /><br />
      <TextField label="Department" variant="standard" type="text"
        name='Dept' value={input.Dept}
        onChange={inputHandler}>
      </TextField><br /><br />
      <TextField label="Salary" variant="standard" type="text" name='Sal' value={input.Sal}
        onChange={inputHandler} >
      </TextField><br /><br />
      <Button sx={{ background: '#B55E4C' }} variant='contained' onClick={submitHandler}>Submit</Button>
      
      
    </div>
  )
}

export default Add