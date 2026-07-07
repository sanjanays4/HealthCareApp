import { Box, Button, TextField, Typography, Paper, MenuItem } from '@mui/material'
import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function Appointment() {
    const { doctorId } = useParams()
    const [doctorname, setDoctorname] = useState("")
    const [slots, setSlots] = useState([])
    const [doctorAvailability, setDoctorAvailability] = useState([])
    const [appointment, setAppointment] = React.useState({
        name: '',
        email: '',
        phone: '',
        doctorId: '',
        date: '',
        slot: '',
        address: ''
    })
    const selectedDay = new Date(
        appointment.date
    ).toLocaleDateString(
        "en-US",
        { weekday: "long" }
    )
    const navigate = useNavigate()
    const handleChange = (e) => {
        setAppointment({
            ...appointment,
            [e.target.name]: e.target.value
        })
        console.log({
            ...appointment,
            [e.target.name]: e.target.value
        })
    }
    useEffect(() => {
        axios.get(`http://localhost:7000/doctor/getdoctorbyid/${doctorId}`)
            .then((res) => {
                console.log("doctor details", res.data.docdata)
                setDoctorname(res.data.docdata.name)
                const doc = res.data.docdata
                generateSlots(
                    doc.timings.from,
                    doc.timings.to
                )
            })
            .catch((error) => {
                console.log(error)
            })
    }, [])
    const generateSlots = (from, to) => {
        let start = parseInt(from.split(":")[0])
        let end = parseInt(to.split(":")[0])

        let timeSlots = []

        for (let i = start; i < end; i++) {

            let slot1 =
                `${i.toString().padStart(2, "0")}:00`

            let slot2 =
                `${(i + 1)
                    .toString()
                    .padStart(2, "0")}:00`

            timeSlots.push(
                `${slot1} - ${slot2}`
            )
        }

        setSlots(timeSlots)
    }
    const utoken = localStorage.getItem("UserToken")

    const handleappointment = async () => {

        if (!appointment.date) {
            alert("Please select a date");
            return;
        }

        if (!appointment.slot) {
            alert("Please select a slot");
            return;
        }

        try {
            const res = await axios.post(
                `http://localhost:7000/appointment/createappointment/${doctorId}`,
                appointment,
                { headers: { "auth-token": utoken } }
            );

            alert("Appointment done successfully");
            navigate('/TrackStatus');

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <Box style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            backgroundColor: '#F4F2F7'
        }}>

            <Paper
                elevation={0}
                style={{
                    width: '400px',
                    padding: '30px',
                    borderRadius: '16px',
                    border: '1px solid #E0D7EE',
                    boxShadow: '0 10px 10px rgb(188, 222, 225)'
                }}
            >
                <Typography
                    variant='h5'
                    style={{
                        textAlign: 'center',
                        color: '#13a0aa',
                        fontWeight: 800,
                        marginBottom: '20px'
                    }}
                >
                    BOOK APPOINTMENT
                </Typography>

                <TextField
                    label="Full Name"
                    name="name"
                    variant="standard"
                    fullWidth
                    style={{ marginBottom: '10px' }}
                    onChange={handleChange}
                />

                <TextField
                    label="Email"
                    name="email"
                    variant="standard"
                    fullWidth
                    style={{ marginBottom: '10px' }}
                    onChange={handleChange}
                />

                <TextField
                    type="number"
                    label="Phone"
                    name="phone"
                    variant="standard"
                    fullWidth
                    style={{ marginBottom: '10px' }}
                    onChange={handleChange}
                />

                <TextField
                    label="Doctor"
                    value={doctorname}
                    variant="standard"
                    fullWidth
                    style={{ marginBottom: '20px' }}
                />

                <TextField
                    label="Date"
                    type="date"
                    name="date"
                    variant='standard'
                    onChange={handleChange}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    style={{ marginBottom: '10px' }}

                />

                <TextField
                    select
                    label="Select Slot"
                    name="slot"
                    value={appointment.slot}
                    onChange={handleChange}
                    variant="standard"
                    fullWidth
                    style={{ marginBottom: '20px' }}
                >
                    {slots.map((slot) => (

                        <MenuItem
                            key={slot}
                            value={slot}
                        >
                            {slot}
                        </MenuItem>

                    ))}
                </TextField>

                <TextField
                    label="Address"
                    name="address"
                    variant="standard"
                    fullWidth
                    multiline
                    rows={3}
                    style={{ marginBottom: '20px' }}
                    onChange={handleChange}
                />

                <Button
                    variant="contained"
                    onClick={handleappointment}
                    fullWidth
                    disableElevation
                    style={{
                        backgroundColor: '#13a0aa',
                        color: 'white',
                        fontWeight: 700,
                        borderRadius: '10px',
                        textTransform: 'none',
                        padding: '10px'
                    }}
                >
                    Book Now
                </Button>

            </Paper>
        </Box>
    )
}