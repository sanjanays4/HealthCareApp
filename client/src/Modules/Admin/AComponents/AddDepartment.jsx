import React, { useState } from 'react';
import { Typography, Paper, TextField, Button, Box, FormControl, InputLabel, Select, MenuItem, Checkbox, ListItemText } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddDepartment() {
    const [department, setDepartment] = useState({
        name: '',
        description: ''
    });


    const navigate = useNavigate()

    const handlechange = (e) => {
        console.log({ ...department, [e.target.name]: e.target.value })
        setDepartment({ ...department, [e.target.name]: e.target.value })
    }
    const handleregister = async () => {
        axios.post("http://localhost:7000/department/registerdepartment", department)
            .then((res) => {
                console.log("registered department:", res)
                alert(res.data.message)
                navigate('/Admin/ViewDepartment')
            })
            .catch((error) => {
                console.log(error)
            })
    };

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)',
            padding: '20px'
        }}>
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    maxWidth: '550px',
                    padding: '40px',
                    borderRadius: 4,
                    bgcolor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid #ffffff',
                    boxShadow: '0 20px 40px rgba(0, 77, 64, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5
                }}
            >
                <Typography
                    variant='h5'
                    fontWeight="700"
                    color="#004d40"
                    textAlign="center"
                    sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1 }}
                >
                    Add New Department
                </Typography>

                <TextField label="Name" name='name' variant="outlined" value={department.name} fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Description" name='description'  value={department.description} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />


                <Button
                    variant="contained"
                    onClick={handleregister}
                    fullWidth
                    size="large"
                    disableElevation
                    sx={{
                        bgcolor: '#00796b',
                        py: 1.5,
                        mt: 2,
                        borderRadius: 2,
                        fontSize: '1rem',
                        fontWeight: '600',
                        textTransform: 'none',
                        '&:hover': { bgcolor: '#004d40' }
                    }}
                >
                    Register Department
                </Button>
            </Paper>
        </Box>
    );
}
