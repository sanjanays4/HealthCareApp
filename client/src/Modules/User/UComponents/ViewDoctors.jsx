import * as React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Typography, Box, Container, Button,
  Select, MenuItem, Card, CardMedia,
  CardContent, CardActions, Chip, Grid
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SchoolIcon from '@mui/icons-material/School';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';

const ACCENT = '#0a6e8a';
const ACCENT_LIGHT = '#e8f4fd';

const cardAnimation = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

export default function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:7000/doctor/getdoctor')
      .then(res => setDoctors(res.data.alldoctors))
      .catch(err => console.log(err));

    axios.get('http://localhost:7000/department/getdepartment')
      .then(res => setDepartments(res.data.alldepartments))
      .catch(err => console.log(err));
  }, []);

  const filtered =
    selectedDept === 'All'
      ? doctors
      : doctors.filter(d => d.departmentId?._id === selectedDept);

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg,#e8f4fd 0%,#f0faf8 100%)', py: 4 }}>
      <style>{cardAnimation}</style>

      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 500, color: ACCENT, letterSpacing: '-0.3px' }}>
          Find a doctor
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
          Book an appointment with our expert specialists
        </Typography>
      </Box>

      {/* Filter dropdown */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Select
          value={selectedDept}
          onChange={e => setSelectedDept(e.target.value)}
          displayEmpty
          size="small"
          sx={{
            minWidth: 260,
            bgcolor: 'white',
            borderRadius: '20px',
            color: ACCENT,
            fontWeight: 500,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#b0dce8', borderRadius: '20px' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: ACCENT },
          }}
        >
          <MenuItem value="All">All Departments</MenuItem>
          {departments.map(dept => (
            <MenuItem key={dept._id} value={dept._id}>{dept.name}</MenuItem>
          ))}
        </Select>
      </Box>

      {/* Count label */}
      <Typography variant="caption" display="block" sx={{ textAlign: 'center', color: 'text.secondary', mb: 2 }}>
        Showing {filtered.length} doctor{filtered.length !== 1 ? 's' : ''}
      </Typography>

      {/* 3-column grid */}
      <Container maxWidth="lg">
        <Grid container spacing={2.5} sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {filtered.map((doc, idx) => (
            <Grid item key={doc._id} sx={{ minWidth: 0 }}>
              <Card
                sx={{
                  borderRadius: '16px',
                  border: '0.5px solid #cce9f0',
                  boxShadow: 'none',
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  animation: 'fadeUp 0.4s ease both',
                  animationDelay: `${idx * 0.07}s`,
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 12px 32px rgba(10,110,138,0.15)',
                  },
                }}
              >
                {/* Image / Avatar area */}
                <Box sx={{ position: 'relative', bgcolor: `${ACCENT}18`, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {doc.doctorimage ? (
                    <CardMedia
                      component="img"
                      image={`http://localhost:7000/image/${doc.doctorimage}`}
                      alt={doc.name}
                      sx={{ width: 120,
                      height: 120,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "4px solid white" ,transition: 'transform 0.35s ease', '&:hover': { transform: 'scale(1.03)' } }}
                    />
                  ) : (
                    <Box sx={{
                      width: 72, height: 72, borderRadius: '50%', bgcolor: ACCENT,
                      color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 24, fontWeight: 500
                    }}>
                      {doc.name?.charAt(0)}
                    </Box>
                  )}
                  {doc.departmentId?.name && (
                    <Box sx={{
                      position: 'absolute', top: 10, right: 10,
                      bgcolor: '#0a6e8ae0', color: 'white',
                      fontSize: 11, px: 1.25, py: 0.5, borderRadius: '12px',
                    }}>
                      {doc.departmentId.name}
                    </Box>
                  )}
                </Box>

                {/* Body */}
                <CardContent sx={{ flex: 1, p: '14px 16px 0' }}>
                  <Typography sx={{ fontSize: 15, fontWeight: 500, color: ACCENT, mb: 0.25 }}>
                    {doc.name}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: '#64b4c8', fontWeight: 500, mb: 1 }}>
                    {doc.specialization}
                  </Typography>

                  {doc.experience && (
                    <Chip
                      label={`${doc.experience} experience`}
                      size="small"
                      sx={{ bgcolor: ACCENT_LIGHT, color: ACCENT, border: '0.5px solid #cce9f0', fontSize: 10, height: 20, mb: 1 }}
                    />
                  )}

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 12, color: 'text.secondary', mb: 0.75 }}>
                    <SchoolIcon sx={{ fontSize: 14, color: '#94c9d8' }} />
                    <Typography variant="body2" sx={{ fontSize: 12 }}>{doc.qualification}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
                    <EventAvailableIcon sx={{ fontSize: 14, color: '#94c9d8' }} />
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e' }} />
                    <Typography variant="body2" sx={{ fontSize: 12, color: 'text.secondary' }}>
                      {doc.availability?.join(', ')}
                    </Typography>
                  </Box>

                  <Box sx={{ height: '0.5px', bgcolor: '#e8f4fb', my: 1.25 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Timings</Typography>
                    <Box sx={{ bgcolor: ACCENT_LIGHT, color: ACCENT, border: '0.5px solid #b0dce8', px: 1, py: 0.35, borderRadius: '8px', fontSize: 11 }}>
                      {doc.timings?.from} – {doc.timings?.to}
                    </Box>
                  </Box>
                </CardContent>

                {/* Actions */}
                <CardActions sx={{ px: 2, pb: 2, pt: 0, gap: 1 }}>
                  <Button
                    fullWidth size="small" variant="outlined"
                    onClick={() => navigate(`/ViewDoctorDetails/${doc._id}`)}
                    sx={{
                      borderRadius: '8px', borderColor: '#b0dce8', color: ACCENT, fontSize: 12,
                      textTransform: 'none', transition: 'all 0.18s ease',
                      '&:hover': { bgcolor: ACCENT_LIGHT, borderColor: ACCENT, transform: 'translateY(-1px)' },
                    }}
                  >
                    Learn more
                  </Button>
                  <Button
                    fullWidth size="small" variant="contained"
                    onClick={() => navigate(`/BookAppointments/${doc._id}`)}
                    sx={{
                      borderRadius: '8px', bgcolor: ACCENT, fontSize: 12,
                      textTransform: 'none', boxShadow: 'none',
                      transition: 'all 0.18s ease',
                      '&:hover': { bgcolor: '#0c7d9c', transform: 'translateY(-1px)', boxShadow: '0 4px 12px rgba(10,110,138,0.3)' },
                    }}
                  >
                    Book now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
