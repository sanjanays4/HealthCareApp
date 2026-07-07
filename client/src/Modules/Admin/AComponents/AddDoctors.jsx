import React, { useState } from 'react';
import { Typography, Paper, TextField, Button, Box, FormControl, InputLabel, Select, MenuItem, Checkbox, ListItemText } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddDoctors() {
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
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

    // const handleDayChange = (day) => {
    //     setDoctor((prev) => {
    //         if (prev.availability.includes(day)) {
    //             // Remove day
    //             return {
    //                 ...prev,
    //                 availability: prev.availability.filter(
    //                     d => d !== day
    //                 )
    //             };
    //         } else {
    //             // Add day
    //             return {
    //                 ...prev,
    //                 availability: [
    //                     ...prev.availability,
    //                     day
    //                 ]
    //             }
    //         }
    //     })
    // };

    const navigate = useNavigate()
    const handleregister = async () => {
        try {
            const formData = new FormData();

            formData.append("name", doctor.name);
            formData.append("email", doctor.email);
            formData.append("phone", doctor.phone);
            formData.append("qualification", doctor.qualification);
            formData.append("specialization", doctor.specialization);
            formData.append("departmentId", doctor.departmentId);
            formData.append("experience", doctor.experience);
            formData.append("timings", JSON.stringify(doctor.timings));
            formData.append("consultationFee", (doctor.consultationFee));
            formData.append("hospitalName",(doctor.hospitalName));
            formData.append("patientsTreated", (doctor.patientsTreated));
            formData.append("rating",(doctor.rating));
            formData.append("about", (doctor.about));
            formData.append(
                "availability",
                JSON.stringify(doctor.availability)
            );
            formData.append(
                "doctorimage",
                doctor.doctorimage
            );

            const res = await axios.post(
                "http://localhost:7000/doctor/registerdoctor",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            alert(res.data.message);
            navigate("/Admin/ViewDoctor");
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        axios.get("http://localhost:7000/department/getdepartment")
            .then(res => setDepartments(res.data.alldepartments))
            .catch(err => console.log(err));
    }, []);

    const handlechange = (e) => {
        const { name, value, files } = e.target;
        if (name === "doctorimage") {
            setDoctor({
                ...doctor,
                doctorimage: files[0]
            })
        }
        else if (name === "from" || name === "to") {
            setDoctor({
                ...doctor,
                timings: {
                    ...doctor.timings,
                    [name]: value
                }
            })
        }
        else {
            setDoctor({
                ...doctor,
                [name]: value
            })
        }
    }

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
                    Add New Doctor
                </Typography>

                <TextField label="Name" name='name' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Email" name='email' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField type='number' label="Phone" name='phone' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Qualification" name='qualification' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Specialization" name='specialization' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <FormControl fullWidth>
                    <InputLabel>Department</InputLabel>
                    <Select
                        name="departmentId"
                        value={doctor.departmentId}
                        onChange={handlechange}
                    >
                        {departments.map((dept) => (
                            <MenuItem key={dept._id} value={dept._id}>
                                {dept.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <TextField label="Experience" name='experience' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Consultation Fees" name='consultationFee' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Hospital Name" name='hospitalName' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Patient Treated" name='patientsTreated' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="Rating" name='rating' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                <TextField label="About" name='about' variant="outlined" fullWidth onChange={handlechange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />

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
                    Register Doctor
                </Button>
            </Paper>
        </Box>
    );
}
