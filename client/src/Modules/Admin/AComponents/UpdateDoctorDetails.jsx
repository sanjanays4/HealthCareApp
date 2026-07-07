import React, { useEffect, useState } from 'react';
import { Typography, Paper, TextField, Button, Box, FormControl, InputLabel, Select, MenuItem, Checkbox, ListItemText } from '@mui/material';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function UpdateDoctorDetails() {
    const [departments, setDepartments] = useState([]);
    const [doctor, setDoctor] = useState({
        name: '',
        email: '',
        phone: '',
        qualification: '',
        specialization: '',
        experience: '',
        availability: [],
        timings: {
            from: '',
            to: ''
        },
        consultationFee: '',
        hospitalName: '',
        patientsTreated: '',
        rating: '',
        about: '',
        departmentId: '',
        doctorimage: ''
    });

    const { id } = useParams();
    const navigate = useNavigate();
    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    useEffect(() => {
        axios.get("http://localhost:7000/department/getdepartment")
            .then(res => setDepartments(res.data.alldepartments))
            .catch(err => console.log(err));
    }, []);

    const handleDayChange = (day) => {
        setDoctor((prev) => {
            if (prev.availability.includes(day)) {
                return {
                    ...prev,
                    availability:
                        prev.availability.filter(
                            d => d !== day
                        )
                };
            } else {
                return {
                    ...prev,
                    availability: [
                        ...prev.availability,
                        day
                    ]
                };
            }
        });
    };

    const handlechange = (e) => {
        const { name, value, files } = e.target;
        if (name === "doctorimage") {
            setDoctor({
                ...doctor,
                doctorimage: files[0]
            });
        }
        else if (name === "from" || name === "to") {
            setDoctor({
                ...doctor,
                timings: {
                    ...doctor.timings,
                    [name]: value
                }
            });
        }
        else {
            setDoctor({
                ...doctor,
                [name]: value
            });
        }
    };
    useEffect(() => {
        axios.get(`http://localhost:7000/doctor/getdoctorbyid/${id}`)
            .then((res) => {
                setDoctor({
                    ...res.data.docdata,
                    departmentId: res.data.docdata.departmentId || "",
                    availability:res.data.docdata.availability || [],
                    timings:res.data.docdata.timings || {
                            from: '',
                            to: ''
                        }
                });
            })
            .catch((error) => {
                console.log(error);
            });
    }, [id]);

    const handleupdate = async () => {
        try {
            const doctordata = new FormData()
            doctordata.append('name', doctor.name)
            doctordata.append('email', doctor.email)
            doctordata.append('phone', doctor.phone)
            doctordata.append('qualification', doctor.qualification)
            doctordata.append('specialization', doctor.specialization)
            doctordata.append('departmentId', doctor.departmentId)
            doctordata.append('experience', doctor.experience)
            doctordata.append('consultationFee', doctor.consultationFee)
            doctordata.append('hospitalName', doctor.hospitalName)
            doctordata.append('patientsTreated', doctor.patientsTreated)
            doctordata.append('rating', doctor.rating)
            doctordata.append('about', doctor.about)
            doctordata.append(
                'availability',
                JSON.stringify(doctor.availability)
            )
            doctordata.append(
                'timings',
                JSON.stringify(doctor.timings)
            )
            if (doctor.doctorimage) {
                doctordata.append('doctorimage', doctor.doctorimage)
            }
            await axios.put(
                `http://localhost:7000/doctor/updatedoctor/${id}`, doctordata,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            )
                .then(() => {
                    alert("Doctor details updated successfully");
                    navigate("/Admin/ViewDoctor");
                })
                .catch((error) => console.log(error))
        }
        catch (error) {
            console.log(error)
        }
    }

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)',
            py: 4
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
                    gap: 1
                }}
            >
                <Typography
                    variant='h5'
                    fontWeight="700"
                    color="#004d40"
                    textAlign="center"
                    sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1 }}
                >
                    Update Doctor Details
                </Typography>

                <TextField label="Name" name='name' value={doctor.name || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Email" name='email' value={doctor.email || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField type='number' label="Phone" name='phone' value={doctor.phone || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Qualification" name='qualification' value={doctor.qualification || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Specialization" name='specialization' value={doctor.specialization || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <FormControl fullWidth>
                    <InputLabel>Department</InputLabel>
                    <Select
                        name="departmentId"
                        value={doctor.departmentId || ''}
                        onChange={handlechange}
                    >
                        {departments.map((dept) => (
                            <MenuItem key={dept._id} value={dept._id}>
                                {dept.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <TextField label="Experience" name='experience' value={doctor.experience || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="consultationFee" name='consultationFee' value={doctor.consultationFee || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="hospitalName" name='hospitalName' value={doctor.hospitalName || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Patients Treated" name='patientsTreated' value={doctor.patientsTreated || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Rating" name='rating' value={doctor.rating || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="About" name='about' value={doctor.about || ''} variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />

                <FormControl fullWidth>
                    <InputLabel>Availability</InputLabel>
                    <Select
                        multiple
                        value={doctor.availability}
                        onChange={(e) =>
                            setDoctor({
                                ...doctor,
                                availability: e.target.value
                            })
                        }
                        renderValue={(selected) =>
                            selected.join(",")
                        }
                        sx={{
                            borderRadius: 2
                        }}
                    >
                        {days.map((day) => (
                            <MenuItem
                                key={day}
                                value={day}
                            >
                                <Checkbox
                                    checked={
                                        doctor.availability.includes(day)
                                    }
                                />
                                <ListItemText
                                    primary={day} />
                            </MenuItem>
                        ))}

                    </Select>

                </FormControl>

                <Box sx={{ display: "flex", gap: 2 }}>
                    <TextField
                        type="time"
                        label="From Time"
                        name="from"
                        value={doctor.timings?.from || ""}
                        fullWidth
                        InputLabelProps={{
                            shrink: true
                        }}
                        onChange={handlechange}
                    />

                    <TextField
                        type="time"
                        label="To Time"
                        name="to"
                        value={doctor.timings?.to || ""}
                        fullWidth
                        InputLabelProps={{
                            shrink: true
                        }}
                        onChange={handlechange}
                    />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                    <TextField
                        type='file'
                        label="Doctor Image"
                        name='doctorimage'
                        variant="outlined"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        onChange={handlechange}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                    {doctor.doctorimage && (
                        <Box
                            component="img"
                            src={typeof doctor.doctorimage === 'string' ? `http://localhost:7000/image/${doctor.doctorimage}` : URL.createObjectURL(doctor.doctorimage)}
                            alt="preview"
                            sx={{ width: 60, height: 60, borderRadius: 2, objectFit: 'cover', border: '1px solid #b2dfdb' }}
                        />
                    )}
                </Box>

                <Button
                    variant="contained"
                    onClick={handleupdate}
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
                    Update Records
                </Button>
            </Paper>
        </Box>
    );
}
