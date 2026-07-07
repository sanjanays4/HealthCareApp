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

export default function ViewFeedback() {

  const [feedbacks, setFeedbacks] = useState([])
  
  useEffect(()=>{
    axios.get('http://localhost:7000/feedback/getfeedback')
    .then((res)=>{
      setFeedbacks(res.data.allfeedback)
    })
    .catch((error)=>{
      console.log(error)
    })
  },[])

  const HandleDelete=(uid)=>{
    axios.delete(`http://localhost:7000/feedback/deletefeedback/${uid}`) // Fixed pid to uid
    .then((res)=>{
      alert("Feedback record deleted")
      setFeedbacks(feedbacks.filter(p => p._id !== uid)) // Local state update for immediate UI feedback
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
        Feedback Management
      </Typography>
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
              <TableCell align="left"><b style={{ color: '#00796b' }}>Email</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Doctor</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Rating</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Feedback</b></TableCell>
              <TableCell align="center"><b style={{ color: '#00796b' }}>Action</b></TableCell>
            </TableRow>
          </TableHead>

         <TableBody>
          {feedbacks.map((row, index) => (
            <TableRow
              key={row._id || index}
              sx={{ 
                '&:hover': { bgcolor: alpha('#e0f2f1', 0.5) },
                '&:last-child td, &:last-child th': { border: 0 } 
              }}
            >
              <TableCell align="left" sx={{ color: '#004d40', fontWeight: 600 }}>{index + 1}</TableCell>
              <TableCell align="left" sx={{ color: '#004d40', fontWeight: 500 }}>{row.appointmentId.name}</TableCell>
              <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.appointmentId.email}</TableCell>
              <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.appointmentId.doctorId.name}</TableCell>
              <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.rating}</TableCell>
              <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.message}</TableCell>
              <TableCell align="center">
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
