import React, { useEffect, useState } from 'react'
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom';

export default function UpdateDepartment() {
  const [department, setDepartment] = useState({
    name: '',
    description: ''
  })

  const {id}=useParams()
  const navigate = useNavigate()

  const handlechange = (e) => {
    console.log({ ...department, [e.target.name]: e.target.value })
    setDepartment({ ...department, [e.target.name]: e.target.value })
  }

  useEffect(()=>{
    axios.get(`http://localhost:7000/department/getdepartmentbyid/${id}`)
    .then((res)=>{
      console.log(res.data.departmentbyid)
      setDepartment(res.data.departmentbyid)
    })
    .catch((error)=>{
      console.log(error)
    })
  },[])

  const handleupdate = async ()=>{
    const departmentdata = new FormData()
    departmentdata.append('name',department.name)
    departmentdata.append('description',department.description)
    try {
      await axios.put(`http://localhost:7000/department/updatedepartment/${id}`,department)
      alert("Department updated")
      navigate('/Admin/ViewDepartment')

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#F4F2F7' }}>
      <Paper 
        elevation={0} 
        style={{ 
          width: '550px', 
          padding: '20px', 
          borderRadius: '16px', 
          border: '1px solid #E0D7EE',
          boxShadow: '0 10px 30px rgba(74, 20, 140, 0.05)' 
        }}
      >
        <Typography 
          variant='h4' 
          style={{ 
            fontFamily: 'times new roman', 
            textAlign: 'center', 
            color: '#004d40', 
            fontWeight: 800,
            marginBottom: '20px'
          }}
        >
          UPDATE CATEGORY
        </Typography>

        <TextField 
          id="outlined" 
          type='text' 
          label="Name" 
          name='name' 
          variant="standard" 
          value={department.name} 
          fullWidth 
          style={{ marginBottom: '10px' }} 
          onChange={handlechange}
          sx={{ '& .MuiInput-underline:after': { borderBottomColor: '#7B1FA2' }, '& .MuiInputLabel-root.Mui-focused': { color: '#7B1FA2' } }}
        />

        <TextField 
          id="outlined" 
          type='description' 
          label="description" 
          name='description' 
          value={department.description} 
          variant="standard" 
          fullWidth 
          style={{ marginBottom: '30px' }} 
          onChange={handlechange}
          sx={{ '& .MuiInput-underline:after': { borderBottomColor: '#7B1FA2' }, '& .MuiInputLabel-root.Mui-focused': { color: '#7B1FA2' } }}
        />

        <Button 
          variant="contained" 
          onClick={handleupdate} 
          fullWidth
          disableElevation
          style={{ 
            backgroundColor: '#004d40', 
            color: 'white', 
            fontWeight: 700, 
            borderRadius: '10px',
            textTransform: 'none',
            padding: '10px'
          }}
        > 
          Update 
        </Button>
      </Paper>
    </div>
  )
}
