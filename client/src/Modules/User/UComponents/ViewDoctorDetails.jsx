import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Box,
  Typography,
  Button,
  Divider,
  Chip,
  Paper
} from '@mui/material';

export default function ViewDoctorDetails() {

  const { id } = useParams();
  const navigate = useNavigate()

  const [doctor, setDoctor] = useState(null);

  useEffect(() => {

    axios.get(`http://localhost:7000/doctor/getdoctorbyid/${id}`)
      .then((res) => {
        setDoctor(res.data.docdata);
        console.log(res.data.docdata);
      })
      .catch((err) => console.log(err));

  }, [id]);

  if (!doctor) {
    return (
      <Typography textAlign="center" mt={5}>
        Loading...
      </Typography>
    );
  }

  return (

    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#7ee3fc3b',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 3
      }}
    >
     
      <Paper
        elevation={6}
        sx={{
          width: '95%',
          maxWidth: '1200px',
          borderRadius: 4,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: {
            xs: 'column',
            md: 'row'
          }
        }}
      >

        {/* LEFT SIDE IMAGE */}

        <Box
          sx={{
            width: {
              xs: '100%',
              md: '35%'
            },
            backgroundColor: '#f5f5f5',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            p: 4
          }}
        >

          <img
            src={`http://localhost:7000/image/${doctor.doctorimage}`}
            alt={doctor.name}
            style={{
              width: '100%',
              maxWidth: '320px',
              borderRadius: '20px',
              objectFit: 'cover'
            }}
          />

        </Box>

        {/* RIGHT SIDE DETAILS */}

        <Box
          sx={{
            flex: 1,
            p: 5
          }}
        >

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#13a0aa'
            }}
          >
            {doctor.name}
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: '#666',
              mt: 1
            }}
          >
            {doctor.specialization}
          </Typography>

          <Box sx={{ mt: 4 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: '#13a0aa'
              }}
            >
              About Doctor
            </Typography>

            <Typography
              sx={{
                color: '#555',
                lineHeight: 1.8
              }}
            >
              {doctor.about}
            </Typography>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography sx={{ mb: 2 }}>
            <strong>Email:</strong> {doctor.email}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Phone:</strong> +91 {doctor.phone}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Qualification:</strong> {doctor.qualification}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Experience:</strong> {doctor.experience} Years
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Timings:</strong> {doctor.timings?.from} - {doctor.timings?.to}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Hospital:</strong> {doctor.hospitalName}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Consultation Fee:</strong> ₹ {doctor.consultationFee}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Patients Treated:</strong> {doctor.patientsTreated}+
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Rating:</strong> ⭐ {doctor.rating}/5
          </Typography>

          {/* AVAILABILITY */}

          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 'bold',
              mt: 3,
              mb: 1
            }}
          >
            Availability
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {
              doctor.availability?.map((day, index) => (
                <Chip
                  key={index}
                  label={day}
                  color="primary"
                />
              ))
            }
          </Box>

          {/* <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 'bold',
              mt: 3,
              mb: 1
            }}
          >
            Languages Known
          </Typography> */}

          {/* <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {
              doctor.languagesKnown?.map((lang, index) => (
                <Chip
                  key={index}
                  label={lang}
                  color="success"
                  variant="outlined"
                />
              ))
            }
          </Box> */}


          {/* BUTTON */}

          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#13a0aa',
                px: 4,
                py: 1.2,
                borderRadius: 3
              }}
              onClick={() => navigate(`/BookAppointments/${id}`)}
            >
              Book Appointment
            </Button>
          </Box>

        </Box>

      </Paper>

    </Box>
  );
}