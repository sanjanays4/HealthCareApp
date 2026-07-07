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
  FormControl,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import axios from "axios";
import AddIcon from '@mui/icons-material/Add';
import { Link } from "react-router-dom";

export default function ViewAppointments() {

  const [appointments, setAppointments] = useState([])
  const [selectedappointment, setSelectedappointment] = useState(null)
  const [status, setStatus] = useState()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    axios.get('http://localhost:7000/appointment/getappointment')
      .then((res) => {
        setAppointments(res.data.allappointments)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  const handlechangestatus = (appointments, status) => {
    setSelectedappointment(appointments)
    setStatus(status)
    setOpen(true)
  }

  const handleconfirm = async () => {

    try {
      console.log(selectedappointment)
      console.log(status)
      await axios.put(
        `http://localhost:7000/appointment/updateappointment/${selectedappointment}`, { status }
      )
      setOpen(false)
      alert("Appointment status updated")
      axios.get('http://localhost:7000/appointment/getappointment')
        .then((res) => {
          console.log(res.data)
          setAppointments(res.data.allappointments)
        })
    } catch (error) {
      console.log(error)
    }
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
          Appointment Management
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
              <TableCell align="left"><b style={{ color: '#00796b' }}>Phone</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Doctor</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Date</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Slot</b></TableCell>
              <TableCell align="left"><b style={{ color: '#00796b' }}>Action</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {appointments.map((row, index) => (
              <TableRow
                key={row._id || index}
                sx={{
                  '&:hover': { bgcolor: alpha('#e0f2f1', 0.5) },
                  '&:last-child td, &:last-child th': { border: 0 }
                }}
              >
                <TableCell align="left" sx={{ color: '#004d40', fontWeight: 600 }}>{index + 1}</TableCell>
                <TableCell align="left" sx={{ color: '#004d40', fontWeight: 500 }}>{row.name}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.email}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.phone}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.doctorId?.name}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.date}</TableCell>
                <TableCell align="left" sx={{ color: 'text.secondary' }}>{row.slot}</TableCell>
                <TableCell align="center">

                  {/* <FormControl fullWidth>
                    <Select
                      value={row.status}
                        disabled={row.status === "Completed"} 
                      onChange={(e) => handlechangestatus(row._id, e.target.value)}
                    >
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Approved">Approved</MenuItem>
                      <MenuItem value="Rejected">Rejected</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                    </Select>
                  </FormControl> */}
                  <FormControl fullWidth>
                    <Select
                      value={row.status}
                      onChange={(e) => handlechangestatus(row._id, e.target.value)}
                    >
                      <MenuItem value="Pending" disabled>
                        Pending
                      </MenuItem>

                      <MenuItem value="Approved" disabled={row.status !== "Pending"}>
                        Approved
                      </MenuItem>

                      <MenuItem value="Rejected" disabled={row.status !== "Pending"}>
                        Rejected
                      </MenuItem>

                      <MenuItem value="Completed" disabled={row.status !== "Approved"}>
                        Completed
                      </MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Confirm status update</DialogTitle>
        <DialogContent>Are you sure you want to change to {status} </DialogContent>
        <DialogActions>
          <Button variant="contained" color="error" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" color="success" onClick={handleconfirm}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
