import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  alpha
} from "@mui/material";
import axios from "axios";
import AddIcon from '@mui/icons-material/Add';
import { Link } from "react-router-dom";

export default function ViewDepartment() {

  const [departments, setDepartments] = useState([])
  
  useEffect(()=>{
    axios.get('http://localhost:7000/department/getdepartment')
    .then((res)=>{
      setDepartments(res.data.alldepartments)
    })
    .catch((error)=>{
      console.log(error)
    })
  },[])

  const HandleDelete=(uid)=>{
    axios.delete(`http://localhost:7000/department/deletedepartment/${uid}`) 
    .then((res)=>{
      alert("Department record deleted")
      setDepartments(departments.filter(p => p._id !== uid))
    })
    .catch((error)=>{
      console.log(error)
    })
  }


  return (
    <Box sx={{ p: 4 }}>
       <Box 
        sx={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          mb: 4 
        }}
      >
      <Typography variant="h5" sx={{ fontWeight: 800, color: '#004d40' }}>
        Department Management
      </Typography>
      <Button
          variant="contained"
          startIcon={<AddIcon />}
          component={Link} to={"/Admin/AddDepartment"}
          disableElevation
          sx={{
            bgcolor: '#00796b',
            borderRadius: '10px',
            textTransform: 'none',
            fontWeight: 700,
            px: 3,
            '&:hover': { bgcolor: '#004d40' }
          }}
        >
          Add Department
        </Button>
       </Box>

      <TableContainer 
        component={Paper} 
        elevation={0} 
        sx={{ 
          borderRadius: 4, 
          border: '1px solid #b2dfdb',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0, 77, 64, 0.05)'
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: '#f0fdfa' }}>
            <TableRow>
              <TableCell align="left"><b style={{ color: '#00796b' }}>SL.No</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Name</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Description</b></TableCell>
              <TableCell align="center"><b style={{ color: '#00796b' }}>Action</b></TableCell>
            </TableRow>
          </TableHead>

         <TableBody>
          {departments.map((row, index) => (
            <TableRow
              key={row._id || index}
              sx={{ 
                '&:hover': { bgcolor: alpha('#e0f2f1', 0.5) },
                '&:last-child td, &:last-child th': { border: 0 } 
              }}
            >
              <TableCell align="left" sx={{ color: '#004d40', fontWeight: 600 }}>{index + 1}</TableCell>
              <TableCell align="left" sx={{ color: '#004d40', fontWeight: 500 }}>{row.name}</TableCell>
              <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.description}</TableCell>
              <TableCell align="center">
                 <Button 
                  variant="outlined" 
                  size="small"
                  component={Link} to={`/Admin/UpdateDepartment/${row._id}`}
                  sx={{
                    mr:3, 
                    color: '#1d858c', 
                    borderColor: '#1d858c',
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': { 
                      borderColor: '#42b7bf', 
                      bgcolor: alpha('#42b7bf', 0.05) 
                    }
                  }}
                > 
                  Update
                </Button>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => HandleDelete(row._id)}
                  sx={{ 
                    color: '#d32f2f', 
                    borderColor: '#d32f2f',
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': { 
                      borderColor: '#c62828', 
                      bgcolor: alpha('#d32f2f', 0.05) 
                    }
                  }}
                > 
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
