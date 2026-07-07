import React, { useState } from 'react';
import {
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  InputAdornment,
  Divider,
  Grid
} from '@mui/material';

import {
  Person,
  Email,
  Lock,
  Phone,
  LocationOn,
  Favorite,
  LocalHospital,
  VerifiedUser
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import registerImage from '../../../assets/hero.jpg';

export default function URegister() {

  const [formdata, setFormdata] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    age: "",
    gender: "",
    bloodGroup: "",
    profileImage: ""
  });

  const navigate = useNavigate();

  const handlechange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };

  const handleregister = () => {

    axios.post(
      "http://localhost:7000/patient/registerpatient",
      formdata
    )
      .then((res) => {

        alert(res.data.message);

        navigate('/');

      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (

    <Box
      sx={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #dff7fa 0%, #d9f8e7 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 3
      }}
    >

      {/* MAIN CONTAINER */}

      <Paper
        elevation={10}
        sx={{
          width: '100%',
          maxWidth: '1000px',
          height: {
            xs: 'auto',
            md: '54x0px'
          },
          borderRadius: '24px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: {
            xs: 'column',
            md: 'row'
          },
          backgroundColor: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)'
        }}
      >

        {/* LEFT SECTION */}

        <Box
          sx={{
            flex: 1,
            position: 'relative',
            display: {
              xs: 'none',
              md: 'flex'
            },
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >

          {/* IMAGE */}

          <img
            src={registerImage}
            alt="Healthcare"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              position: 'absolute'
            }}
          />

          {/* OVERLAY */}

          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom right, rgba(19,160,170,0.75), rgba(0,0,0,0.55))'
            }}
          />

          {/* CONTENT */}

          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              color: 'white',
              p: 6
            }}
          >

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                mb: 2,
                lineHeight: 1.2
              }}
            >
              Your Health,
              <br />
              Our Priority
            </Typography>

            <Typography
              variant="body1"
              sx={{
                opacity: 0.9,
                maxWidth: '400px',
                lineHeight: 1.8
              }}
            >
              Book appointments with trusted doctors,
              manage your health records, and get
              connected with healthcare professionals
              instantly.
            </Typography>

          </Box>

          {/* FEATURES */}

          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              p: 3,
              color: 'white'
            }}
          >

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                mb: 2
              }}
            >
              <VerifiedUser />
              <Typography>
                Secure Patient Authentication
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                mb: 2
              }}
            >
              <LocalHospital />
              <Typography>
                Trusted Healthcare Professionals
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2
              }}
            >
              <Favorite />
              <Typography>
                Fast & Easy Appointment Booking
              </Typography>
            </Box>

          </Box>

        </Box>

        {/* RIGHT SECTION */}

        <Box
          sx={{
            flex: 1,
            p: {
              xs: 2,
              md: 3
            },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            overflowY: 'auto'
          }}
        >

          {/* HEADER */}

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: '#13a0aa',
              textAlign: 'center',
              mb: 1,
              mt: 2
            }}
          >
            HealthConnect
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: '#666',
              textAlign: 'center',
              mb: 1
            }}
          >
            Create your patient account
          </Typography>

          <Divider sx={{ mb: 1 }} />

          {/* NAME */}

          <TextField
            label="Full Name"
            name="name"
            fullWidth
            value={formdata.name}
            onChange={handlechange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person sx={{ color: '#13a0aa' }} />
                </InputAdornment>
              )
            }}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
          />

          {/* EMAIL */}

          <TextField
            label="Email Address"
            name="email"
            type="email"
            fullWidth
            value={formdata.email}
            onChange={handlechange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email sx={{ color: '#13a0aa' }} />
                </InputAdornment>
              )
            }}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
          />

          {/* PASSWORD */}

          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            value={formdata.password}
            onChange={handlechange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: '#13a0aa' }} />
                </InputAdornment>
              )
            }}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
          />

          {/* PHONE */}

          <TextField
            label="Phone Number"
            name="phone"
            type="number"
            fullWidth
            value={formdata.phone}
            onChange={handlechange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Phone sx={{ color: '#13a0aa' }} />
                </InputAdornment>
              )
            }}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
          />

            <TextField
              fullWidth
              label="Age"
              name="age"
              value={formdata.age}
              onChange={handlechange}
               sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
            />
       

            <TextField
              fullWidth
              label="Gender"
              name="gender"
              value={formdata.gender}
              onChange={handlechange}
               sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
            />

          
            <TextField
              fullWidth
              label="Blood Group"
              name="bloodGroup"
              value={formdata.bloodGroup}
              onChange={handlechange}
               sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
            />
          

          {/* ADDRESS */}

          <TextField
            label="Address"
            name="address"
            fullWidth
            multiline
            rows={2}
            value={formdata.address}
            onChange={handlechange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOn sx={{ color: '#13a0aa' }} />
                </InputAdornment>
              )
            }}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px'
              }
            }}
          />

          {/* BUTTON */}

          <Button
            variant="contained"
            fullWidth
            onClick={handleregister}
            sx={{
              background:
                'linear-gradient(to right, #13a0aa, #0f8b94)',
              borderRadius: '14px',
              py: 1.5,
              fontSize: '16px',
              fontWeight: 700,
              textTransform: 'none',
              boxShadow: '0 8px 20px rgba(19,160,170,0.3)',
              '&:hover': {
                background:
                  'linear-gradient(to right, #0f8b94, #0b7279)'
              }
            }}
          >
            Create Account
          </Button>

          {/* LOGIN */}

          <Typography
            sx={{
              textAlign: 'center',
              mt: 1,
              color: '#666'
            }}
          >
            Already have an account?
          </Typography>

          <Button
            onClick={() => navigate('/')}
            sx={{
              color: '#13a0aa',
              fontWeight: 700,
              textTransform: 'none'
            }}
          >
            Login Here
          </Button>

        </Box>

      </Paper>

    </Box>
  );
}