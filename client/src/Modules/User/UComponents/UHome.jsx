import React from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Avatar,
  Container,
  CardMedia,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon
} from "@mui/material";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import card from '../../../assets/card.jpg'
import cards from '../../../assets/card2.jpg'
import card3 from '../../../assets/card3.jpg'
import images from '../../../assets/images.jpg'
import doctor from "../../../assets/doctor.jpg";

// ─── DATA ─────────────────────────────────────

const feedbacks = [
  { name: "Asha", text: "The booking experience was incredibly smooth. I got an appointment with a specialist in under 3 minutes. Highly recommended platform." },
  { name: "Rahul", text: "Video consultation saved me during the rains. My cardiologist reviewed my reports live and prescribed medication the same day. Brilliant!" },
  { name: "Meera", text: "Managing my kids' appointments from one account is a lifesaver. Smart reminders, digital records — everything is so convenient.Loved how easy it is to manage appointments." },
];

const cardStyle = {
  borderRadius: "20px",
  background: "rgba(255,255,255,0.85)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  border: "1px solid rgba(255,255,255,0.4)",
};
// ─── COMPONENT ─────────────────────────────────

export default function Home() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:7000/doctor/getdoctor");

        setDoctors(res.data.alldoctors || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDoctors();
  }, []);
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.get("http://localhost:7000/department/getdepartment");

        setDepartments(res.data.alldepartments || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDepartments();
  }, []);

  return (
    <Box sx={{
      background: "linear-gradient(180deg, #d8eff5 0%, #eef6f8 100%)",
      minHeight: "100vh",
    }}>

      {/* ── HERO ── */}
      <Box
        sx={{
          position: "relative",
          height: "75vh",
          display: "flex",
          alignItems: "center",
          backgroundImage: `url(${doctor})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(120deg, rgba(0, 77, 64, 0.85), rgba(19,160,170,0.6))"
          }}
        />

        {/* Content */}
        <Container sx={{ position: "relative", zIndex: 2 }}>
          <Typography
            variant="h3"
            sx={{
              color: "#fff",
              fontWeight: 900,
              mb: 2,
              maxWidth: 600,
            }}
          >
            Smart Healthcare <br /> At Your Fingertips
          </Typography>

          <Typography sx={{ color: "#e0f2f1", mb: 4, maxWidth: 500, fontFamily: "Nunito,sans-serif" }}>
            Connect with certified specialists, book appointments instantly, and
            manage your health records — all in one seamless platform built for you.
          </Typography>

          <Button
            onClick={() => navigate("/ViewDoctors")}
            sx={{
              background: "#fff",
              color: "#13a0aa",
              px: 4,
              py: 1.5,
              borderRadius: "30px",
              fontWeight: 700,
              "&:hover": { background: "#e0f7f8" },
            }}
          >
            Find Doctors
          </Button>
        </Container>

        {/* Floating Glass Card */}
        <Box
          sx={{
            position: "absolute",
            bottom: 150,
            right: 20,
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(12px)",
            borderRadius: "20px",
            p: 3,
            color: "#fff",
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
          }}
        >
          <Typography sx={{ fontWeight: 700 }}>
            1,200+ Verified Doctors
          </Typography>
          <Typography variant="body2">
            98% Satisfaction Rate
          </Typography>
        </Box>
        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            right: 240,
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(12px)",
            borderRadius: "20px",
            p: 3,
            color: "#fff",
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
          }}
        >
          <Typography sx={{ fontWeight: 700 }}>
            50,000+ Happy Patients
          </Typography>
          <Typography variant="body2">
            Trusted healthcare platform
          </Typography>
        </Box>
      </Box>


      {/* ── SPECIALTIES ── */}
      <Container sx={{ py: 8 }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: 800, mb: 4 }}
        >
          Browse Specialties
        </Typography>

        <Box sx={{ display: "flex", gap: 4 }}>

          {/* ─── LEFT SIDEMENU ─── */}
          <Box
            sx={{
              width: 260,
              bgcolor: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(8px)",
              borderRadius: "16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
              overflow: "hidden",
              "&.Mui-selected": {
                bgcolor: "rgba(19,160,170,0.12)",
                borderLeft: "4px solid #13a0aa",
                color: "#0b6b73",
                fontWeight: 700
              },
            }}
          >
            <List>
              {departments.map((dept, index) => (
                <ListItemButton
                onClick={()=>{navigate("/ViewDoctors")}}
                  key={index}
                  selected={index === 0} // highlight first (static for now)
                  sx={{
                    "&.Mui-selected": {
                      bgcolor: "#e0f7f8",
                      borderLeft: "4px solid #13a0aa",
                      color: "#13a0aa",
                      fontWeight: 700
                    },
                    "&.Mui-selected:hover": {
                      bgcolor: "#d0f0f2"
                    }
                  }}
                >
                  {/* Optional icon */}
                  <ListItemIcon>
                    <MedicalServicesIcon sx={{ color: "#055b6bd9" }} />
                  </ListItemIcon>

                  <ListItemText primary={dept.name} />
                </ListItemButton>
              ))}
            </List>
          </Box>

          {/* ─── RIGHT CARDS ─── */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexWrap: "wrap",
              gap: 3
            }}
          >
            <Card

              sx={{
                ...cardStyle,
                display: "flex",
                flex: 1,
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
              }}
            >
              {/* Image LEFT */}
              <CardMedia
                component="img"
                image={card}
                alt="Medical"
                sx={{
                  width: 300,
                  objectFit: "fill",
                }}
              />

              {/* Content RIGHT */}
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                  Medical Check Up
                </Typography>

                <Typography sx={{ color: "#6b7c93", mb: 3 }}>
                  Book in-person or video consultations. Access your health records, prescriptions and
                  reports securely from any device at any time.
                </Typography>

                <Box
                  sx={{
                    display: "inline-block",
                    px: 3,
                    py: 1,
                    mb: 2,
                    borderRadius: "20px",
                    bgcolor: "#055b6bd9",
                    color: "#fff",
                    fontWeight: 600,
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#379da5"
                    }
                  }}
                >
                  Learn More
                </Box>
              </CardContent>
            </Card>
          </Box>

        </Box>
      </Container>


      {/* CARD-2 */}
      <Container sx={{ mb: 10 }}>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            mb: 5,
            mt: 5
          }}
        >
          <Card
            sx={{
              ...cardStyle,
              display: "flex",
              flex: 1,
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
            }}
          >
            {/* Image LEFT */}
            <CardMedia
              component="img"
              image={card3}
              alt="Medical"
              sx={{
                width: 350,
                objectFit: "cover",
                borderRadius: "20px",
                marginRight: 4
              }}
            />

            {/* Content RIGHT */}
            <CardContent sx={{ p: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Connect with doctor
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                Anywhere & Anytime
              </Typography>

              <Typography sx={{ color: "#6b7c93", mb: 3 }}>
                Our platform gives you instant access to 1,200+ certified specialists across 40+ fields.
                Whether you need a quick consultation or a detailed follow-up, we connect you in minutes.
              </Typography>

              <Box
                sx={{
                  display: "inline-block",
                  px: 3,
                  py: 1,
                  mb: 2,
                  borderRadius: "20px",
                  bgcolor: "#055b6bd9",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "#379da5"
                  }
                }}
              >
                Learn More
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container >

      {/* CARD-3 */}
      <Container>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            mb: 5,
            mt: 5
          }}
        >
          <Card
            sx={{
              ...cardStyle,
              display: "flex",
              flex: 1,
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
            }}
          >

            {/* Content LEFT */}
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Quality Health Starts with
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Quality Doctors - Trust the
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                Experts
              </Typography>

              <Typography sx={{ color: "#6b7c93", mb: 3 }}>
                Our platform gives you instant access to 1,200+ certified specialists across 40+ fields.
                Whether you need a quick consultation or a detailed follow-up, we connect you in minutes.
              </Typography>

              <Button
                sx={{
                  display: "inline-block",
                  px: 3,
                  py: 1,
                  mb: 2,
                  borderRadius: "20px",
                  bgcolor: "#055b6bd9",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "#379da5"
                  }
                }}
                onClick={()=>navigate("/ViewDoctors")}
              >
                Check
              </Button>
            </CardContent>
            {/* Image LEFT */}
            <CardMedia
              component="img"
              image={cards}
              alt="Medical"
              sx={{
                width: 350,
                objectFit: "fill",
                marginLeft: 10,
                borderRadius: '20px'
              }}
            />
          </Card>
        </Box>
      </Container >

      {/* ── DOCTORS ── */}
      <Container sx={{ py: 6 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, textAlign: 'center' }}>
          Top Rated Doctors
        </Typography>

        <Box sx={{ display: "flex", gap: 5 }}>
          {doctors.slice(0, 6).map((doc) => (

            <Card key={doc._id} sx={{ ...cardStyle, width: 260, borderRadius: "20px", p: 2 }}>

              <Avatar
                src={`http://localhost:7000/image/${doc.doctorimage}`} // if you store image
                sx={{ width: 60, height: 60, mx: "auto", mb: 2 }}
              />

              <Typography sx={{ fontWeight: 700 }}>
                {doc.name}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {doc.specialization}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                ⭐ {doc.rating || "4.5"}
              </Typography>

              <Button
                onClick={() => navigate(`/BookAppointments/${doc._id}`)}
                sx={{
                  mt: 2,
                  borderRadius: "20px",
                  background: "#055b6bd9",
                  color: "#fff",
                }}
              >
                Book
              </Button>

            </Card>
          ))}
        </Box>
      </Container>

      {/* ── IMAGE BANNER ── */}
      < Box
        sx={{
          height: 260,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }
        }
      />

      {/* ── FEEDBACK ── */}
      <Box sx={{ display: "flex", gap: 3, mt: 5, mb: 5, mx: 5 }}>
        {feedbacks.map((f) => (
          <Card
            key={f.name}
            sx={{
              ...cardStyle,
              flex: 1,
              borderRadius: "20px",
              p: 3,
              background: "#fff",
              boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-6px)",
              },
            }}
          >
            {/* Profile */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "#055b6bd9",
                  width: 45,
                  height: 45,
                  fontWeight: 700,
                }}
              >
                {f.name.charAt(0)}
              </Avatar>

              <Box>
                <Typography sx={{ fontWeight: 700 }}>
                  {f.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Verified Patient
                </Typography>
              </Box>
            </Box>

            {/* Stars */}
            <Typography sx={{ color: "#f5a623", mb: 1 }}>
              ★★★★
            </Typography>

            {/* Text */}
            <Typography sx={{ fontStyle: "italic", color: "#5a7080" }}>
              "{f.text}"
            </Typography>
          </Card>
        ))}
      </Box>

      {/* ── FOOTER ── */}
      <Box
  sx={{
    background: "linear-gradient(135deg, #055b6b, #044954)",
    color: "#fff",
    pt: 6,
    pb: 3,
    mt: 6
  }}
>
  <Container>

    {/* MAIN GRID */}
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" },
        gap: 5
      }}
    >

      {/* ─── BRAND ─── */}
      <Box>
        <Typography sx={{ fontWeight: 800, fontSize: 28 }}>
          HealthConnect
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "rgba(255,255,255,0.75)",
            maxWidth: 320,
            lineHeight: 1.8
          }}
        >
          Connecting patients with trusted doctors across India.
          Book appointments, track health, and access care seamlessly.
        </Typography>

        {/* SOCIAL ICONS */}
        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          {["🌐", "📘", "🐦", "📸"].map((icon, i) => (
            <Box
              key={i}
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255,255,255,0.08)",
                cursor: "pointer",
                transition: "all 0.25s ease",
                "&:hover": {
                  background: "#13a0aa",
                  transform: "translateY(-3px)"
                }
              }}
            >
              {icon}
            </Box>
          ))}
        </Box>
      </Box>

      {/* ─── COMPANY LINKS ─── */}
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 2 }}>
          Company
        </Typography>

        {["About Us", "Careers", "Blog", "Contact"].map((item, i) => (
          <Typography
            key={i}
            variant="body2"
            sx={{
              mb: 1,
              color: "rgba(255,255,255,0.75)",
              cursor: "pointer",
              transition: "all 0.2s ease",
              "&:hover": {
                color: "#7de8ef",
                transform: "translateX(4px)"
              }
            }}
          >
            {item}
          </Typography>
        ))}
      </Box>

      {/* ─── CONTACT ─── */}
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 2 }}>
          Contact
        </Typography>

        <Typography variant="body2" sx={{ mb: 1, color: "rgba(255,255,255,0.75)" }}>
          📍 Mangaluru, India
        </Typography>

        <Typography variant="body2" sx={{ mb: 1, color: "rgba(255,255,255,0.75)" }}>
          📧 support@healthconnect.com
        </Typography>

        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.75)" }}>
          📞 +91 98765 43210
        </Typography>
      </Box>

    </Box>

    {/* ─── DIVIDER ─── */}
    <Box
      sx={{
        height: "1px",
        background: "rgba(255,255,255,0.15)",
        my: 4
      }}
    />

    {/* ─── BOTTOM BAR ─── */}
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2
      }}
    >
      <Typography sx={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
        © 2026 HealthConnect. All rights reserved.
      </Typography>

      <Box sx={{ display: "flex", gap: 3 }}>
        {["Privacy Policy", "Terms", "Support"].map((item, i) => (
          <Typography
            key={i}
            sx={{
              fontSize: 13,
              color: "rgba(255,255,255,0.7)",
              cursor: "pointer",
              transition: "0.2s",
              "&:hover": { color: "#7de8ef" }
            }}
          >
            {item}
          </Typography>
        ))}
      </Box>
    </Box>

  </Container>
</Box>
    </Box >
  );
}