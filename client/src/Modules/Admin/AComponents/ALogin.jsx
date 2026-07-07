import React, { useState } from 'react';
import { Typography, Paper, TextField, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AdminPanelSettings} from '@mui/icons-material'; 
import axios from 'axios';

export default function ALogin() {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    console.log({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    axios.post('http://localhost:7000/admin/adminlogin', loginData)
      .then((res) => {
        if(res.data.success){ 
          localStorage.setItem('UserToken', res.data.token);
          navigate('/Admin/Home');
        } else {
          alert('Invalid admin credentials.');
        }
      })
      .catch((error) => {
        console.log(error);
        alert('Login failed. Please try again.');
      });
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      background: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)', // Subtle medical gradient
    }}>
      <Paper 
        elevation={0} 
        sx={{ 
          width: '100%',
          maxWidth: '420px', 
          padding: '48px 40px', 
          borderRadius: 4, 
          bgcolor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid #ffffff',
          boxShadow: '0 20px 40px rgba(0, 77, 64, 0.1)', // Soft teal shadow
          display: 'flex',
          flexDirection: 'column',
          gap: 3
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 1 }}>
          <Box sx={{ 
            bgcolor: '#00796b', 
            width: 50, 
            height: 50, 
            borderRadius: '12px', 
            display: 'inline-flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            mb: 2
          }}>
            <AdminPanelSettings sx={{ color: '#fff', fontSize: 30 }} />
          </Box>
          <Typography variant='h5' fontWeight="700" color="#004d40">
            Admin Portal
          </Typography>
          <Typography variant='body2' color="text.secondary">
            Secure access for hospital management
          </Typography>
        </Box>
        
        <TextField 
          label="Admin Email" 
          name='email' 
          variant="outlined" 
          fullWidth 
          value={loginData.email}
          onChange={handleChange}
          // InputProps={{
          //   startAdornment: (
          //     <InputAdornment position="start">
          //       <Email sx={{ color: '#00796b' }} fontSize="small" />
          //     </InputAdornment>
          //   ),
          // }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
        />
        
        <TextField 
          label="Password" 
          name='password' 
          type='password' 
          variant="outlined" 
          fullWidth 
          value={loginData.password}
          onChange={handleChange}
          // InputProps={{
          //   startAdornment: (
          //     <InputAdornment position="start">
          //       <Lock sx={{ color: '#00796b' }} fontSize="small" />
          //     </InputAdornment>
          //   ),
          // }}
          sx={{ borderRadius: 2 } }
        />

        <Button 
          variant="contained" 
          onClick={handleLogin} 
          fullWidth
          size="large"
          disableElevation
          sx={{ 
            bgcolor: '#00796b', 
            py: 1.5,
            borderRadius: 2,
            fontSize: '1rem',
            fontWeight: '600',
            textTransform: 'none',
            '&:hover': { bgcolor: '#004d40' }
          }}
        >
          Authenticate Login
        </Button>

      </Paper>
    </Box>
  );
}
