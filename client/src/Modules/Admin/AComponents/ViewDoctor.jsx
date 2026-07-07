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
  alpha,
  Avatar
} from "@mui/material";
import axios from "axios";
import AddIcon from '@mui/icons-material/Add';
import { Link, useNavigate } from "react-router-dom";

export default function ViewDoctor() {

  const [doctors, setDoctors] = useState([])
  useEffect(() => {
    axios.get('http://localhost:7000/doctor/getdoctor')
      .then((res) => {
        setDoctors(res.data.alldoctors)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  const HandleDelete = (uid) => {
    axios.delete(`http://localhost:7000/doctor/deletedoctor/${uid}`)
      .then((res) => {
        alert("Doctor deleted successfully")
        setDoctors(doctors.filter(doc => doc._id !== uid))
      })
      .catch((error) => {
        console.log(error)
      })
  }

  const navigate = useNavigate()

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
          Doctor Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          component={Link} to={"/Admin/AddDoctors"}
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
          Add Doctor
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
              <TableCell align="left"><b style={{ color: '#00796b' }}>Image</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Name</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Email</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Phone</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Qualification</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Specialization</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Experience</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Availability</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Timings</b></TableCell>
              <TableCell align="center"><b style={{ color: '#00796b' }}>Action</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {doctors.map((row, index) => (
              <TableRow
                key={row._id}
                sx={{
                  '&:hover': { bgcolor: alpha('#e0f2f1', 0.5) },
                  '&:last-child td, &:last-child th': { border: 0 }
                }}
              >
                <TableCell align="left" sx={{ color: '#004d40', fontWeight: 600 }}>{index + 1}</TableCell>
                <TableCell align="left">
                  <Avatar 
                    src={`http://localhost:7000/image/${row.doctorimage}`} 
                    variant="rounded"
                    sx={{ width: 60, height: 60, border: '1px solid #b2dfdb' }}
                  />
                </TableCell>
                <TableCell align="left" sx={{ color: '#004d40', fontWeight: 500 }}>{row.name}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.email}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.phone}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.qualification}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.specialization}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.experience} Yrs</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.availability?.join(", ")}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}> {row.timings?.from} - {row.timings?.to}</TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      component={Link} to={`/Admin/UpdateDoctorDetails/${row._id}`}
                      sx={{
                        color: '#00796b',
                        borderColor: '#00796b',
                        borderRadius: '6px',
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                          borderColor: '#004d40',
                          bgcolor: alpha('#00796b', 0.05)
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
                        borderRadius: '6px',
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
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
