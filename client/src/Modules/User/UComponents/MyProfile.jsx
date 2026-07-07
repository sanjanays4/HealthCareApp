import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Avatar,
  Card,
  Grid,
  Button,
  Chip,
  Stack,
  TextField,
  Divider,
  alpha,
  Tabs,
  Tab
} from "@mui/material";

import axios from "axios";
import { useNavigate } from "react-router-dom";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ReviewsRoundedIcon from "@mui/icons-material/ReviewsRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";

const ACCENT = "#0a6e8a";
const ACCENT_LIGHT = "#e8f4fd";

export default function PatientProfile() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(0);

  const [appointments, setAppointments] = useState([]);
  const [payments, setPayments] = useState([]);

  const [editMode, setEditMode] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    bloodGroup: "",
    profileImage: ""
  });

  const token = localStorage.getItem("UserToken");

  useEffect(() => {
    if (!token) return;

    fetchProfile();
    fetchAppointments();
    fetchPayments();
  }, [token]);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/patient/getprofile",
        {
          headers: {
            "auth-token": token
          }
        }
      );

      if (res.data.success) {
        setProfile(res.data.udata);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/appointment/getpatientappointments",
        {
          headers: {
            "auth-token": token
          }
        }
      );

      setAppointments(res.data.allappointments || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchPayments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/payment/my-payments",
        {
          headers: {
            "auth-token": token
          }
        }
      );

      setPayments(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        "http://localhost:7000/patient/updateprofile",
        profile,
        {
          headers: {
            "auth-token": token
          }
        }
      );

      setEditMode(false);
      fetchProfile();
    } catch (err) {
      console.log(err);
    }
  };

  const totalAppointments = appointments.length;

  const completedAppointments = appointments.filter(
    (a) => a.status === "Completed"
  ).length;

  const pendingAppointments = appointments.filter(
    (a) => a.status === "Pending"
  ).length;

  const totalPayments = payments.length;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#e8f4fd 0%,#f4fbff 50%,#f0faf8 100%)",
        p: {
          xs: 2,
          md: 4
        }
      }}
    >
      {/* TOP PROFILE SECTION */}

      <Card
        elevation={0}
        sx={{
          borderRadius: "28px",
          overflow: "hidden",
          border: "1px solid #f5f4d8",
          boxShadow: "0 10px 30px #0a6e8a14",
          mb: 4
        }}
      >
        {/* TOP BANNER */}

        <Box
          sx={{
            height: 140,
            background:
              "linear-gradient(135deg,#64b4c8,#64b4c8)"
          }}
        />

        <Box
          sx={{
            px: {
              xs: 2,
              md: 4
            },
            pb: 4,
            mt: "-55px"
          }}
        >
          <Grid container spacing={3} alignItems="center">
            {/* LEFT */}

            <Grid item xs={12} md={8}>
              <Stack
                direction={{
                  xs: "column",
                  sm: "row"
                }}
                spacing={3}
                alignItems={{
                  xs: "flex-start",
                  sm: "center"
                }}
              >
                <Avatar
                  src={profile.profileImage}
                  sx={{
                    width: 110,
                    height: 110,
                    border: "5px solid white",
                    boxShadow:
                      "0 10px 25px rgba(0,0,0,0.12)"
                  }}
                />

                {!editMode ? (
                  <Box>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        color: ACCENT
                      }}
                    >
                      {profile.name}
                    </Typography>

                    <Typography
                      sx={{
                        color: "text.secondary",
                        mt: 2
                      }}
                    >
                      {profile.email}
                    </Typography>

                    <Typography
                      sx={{
                        color: "text.secondary"
                      }}
                    >
                      {profile.phone}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      flexWrap="wrap"
                      sx={{ mt: 2 }}
                    >
                      <Chip
                        label={`Age: ${profile.age || "N/A"}`}
                        sx={{
                          bgcolor: ACCENT_LIGHT,
                          color: ACCENT
                        }}
                      />

                      <Chip
                        label={profile.gender || "Gender"}
                        sx={{
                          bgcolor: ACCENT_LIGHT,
                          color: ACCENT
                        }}
                      />

                      <Chip
                        label={
                          profile.bloodGroup || "Blood Group"
                        }
                        sx={{
                          bgcolor: "#ffeaea",
                          color: "#d32f2f"
                        }}
                      />
                    </Stack>
                  </Box>
                ) : (
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Name"
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            name: e.target.value
                          })
                        }
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Phone"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            phone: e.target.value
                          })
                        }
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Age"
                        value={profile.age}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            age: e.target.value
                          })
                        }
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Gender"
                        value={profile.gender}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            gender: e.target.value
                          })
                        }
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Blood Group"
                        value={profile.bloodGroup}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            bloodGroup: e.target.value
                          })
                        }
                      />
                    </Grid>
                  </Grid>
                )}
              </Stack>
            </Grid>

            {/* RIGHT */}

            <Grid item xs={12} md={4}>
              <Stack
                direction={{
                  xs: "row",
                  md: "column"
                }}
                spacing={2}
                justifyContent="center"
                alignItems={{
                  xs: "stretch",
                  md: "flex-end"
                }}
              >
                <Button
                  variant="contained"
                  startIcon={
                    editMode ? (
                      <SaveRoundedIcon />
                    ) : (
                      <EditRoundedIcon />
                    )
                  }
                  onClick={() =>
                    editMode
                      ? handleUpdate()
                      : setEditMode(true)
                  }
                  sx={{
                    bgcolor: ACCENT,
                    borderRadius: "12px",
                    textTransform: "none",
                    px: 3,
                    py: 1.2,
                    boxShadow: "none",

                    "&:hover": {
                      bgcolor: "#0c7d9c"
                    }
                  }}
                >
                  {editMode
                    ? "Save Changes"
                    : "Update Profile"}
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => navigate("/Home")}
                  sx={{
                    borderRadius: "12px",
                    textTransform: "none",
                    borderColor: "#b0dce8",
                    color: ACCENT
                  }}
                >
                  Back to Home
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Card>

      {/* STATS */}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          {
            title: "Appointments",
            value: totalAppointments,
            icon: <EventRoundedIcon />,
            color: ACCENT
          },
          {
            title: "Completed",
            value: completedAppointments,
            icon: <CalendarMonthRoundedIcon />,
            color: "#22c55e"
          },
          {
            title: "Pending",
            value: pendingAppointments,
            icon: <AccessTimeRoundedIcon />,
            color: "#f59e0b"
          },
          {
            title: "Payments",
            value: totalPayments,
            icon: <CurrencyRupeeRoundedIcon />,
            color: "#2563eb"
          }
        ].map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              elevation={0}
              sx={{
                borderRadius: "22px",
                p: 3,
                border: "1px solid #dbeef5",
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(8px)",
                transition: "0.25s",

                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow:
                    "0 10px 24px rgba(10,110,138,0.12)"
                }
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: item.color
                    }}
                  >
                    {item.value}
                  </Typography>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      mt: 0.5
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>

                <Avatar
                  sx={{
                    bgcolor: alpha(item.color, 0.12),
                    color: item.color
                  }}
                >
                  {item.icon}
                </Avatar>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* TABS */}

      <Card
        elevation={0}
        sx={{
          borderRadius: "24px",
          border: "1px solid #dbeef5",
          overflow: "hidden"
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          variant="fullWidth"
          sx={{
            bgcolor: "#f7fcff",

            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              color: ACCENT
            },

            "& .Mui-selected": {
              color: ACCENT
            },

            "& .MuiTabs-indicator": {
              backgroundColor: ACCENT
            }
          }}
        >
          <Tab
            icon={<EventRoundedIcon />}
            iconPosition="start"
            label="Appointments"
          />

          <Tab
            icon={<PaymentsRoundedIcon />}
            iconPosition="start"
            label="Payments"
          />

          <Tab
            icon={<ReviewsRoundedIcon />}
            iconPosition="start"
            label="Feedback"
          />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {/* APPOINTMENTS */}

          {activeTab === 0 && (
            <Grid container spacing={3}>
              {appointments.map((a) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  key={a._id}
                >
                  <Card
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: "20px",
                      border: "1px solid #dbeef5",
                      background:
                        "linear-gradient(135deg,#ffffff,#f7fcff)",
                      transition: "0.25s",

                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow:
                          "0 8px 20px rgba(10,110,138,0.12)"
                      }
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        color: ACCENT,
                        mb: 1
                      }}
                    >
                      Dr. {a.doctorId?.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {a.date}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      Slot: {a.slot}
                    </Typography>

                    <Chip
                      label={a.status}
                      size="small"
                      sx={{
                        mt: 2,
                        bgcolor: ACCENT_LIGHT,
                        color: ACCENT
                      }}
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* PAYMENTS */}

          {activeTab === 1 && (
            <Grid container spacing={3}>
              {payments.map((p) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  key={p._id}
                >
                  <Card
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: "20px",
                      border: "1px solid #dbeef5",
                      background:
                        "linear-gradient(135deg,#ffffff,#f7fcff)"
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        color: ACCENT
                      }}
                    >
                      ₹ {p.amount}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        mt: 1,
                        color: "text.secondary"
                      }}
                    >
                      {p.paymentMode}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary"
                      }}
                    >
                      {p.date}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Chip
                      label={p.paymentStatus}
                      size="small"
                      sx={{
                        bgcolor: ACCENT_LIGHT,
                        color: ACCENT
                      }}
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* FEEDBACK */}

          {activeTab === 2 && (
            <Grid container spacing={3}>
              {appointments
                .filter(
                  (a) => a.status === "Completed"
                )
                .map((a) => (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    key={a._id}
                  >
                    <Card
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: "20px",
                        border: "1px solid #dbeef5",
                        background:
                          "linear-gradient(135deg,#ffffff,#f7fcff)"
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: ACCENT
                        }}
                      >
                        Dr. {a.doctorId?.name}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          mt: 1,
                          color: "text.secondary"
                        }}
                      >
                        Appointment Completed
                      </Typography>

                      <Button
                        variant="contained"
                        fullWidth
                        onClick={() =>
                          navigate(
                            `/Feedback/${a._id}`
                          )
                        }
                        sx={{
                          mt: 3,
                          borderRadius: "10px",
                          textTransform: "none",
                          bgcolor: ACCENT,
                          boxShadow: "none",

                          "&:hover": {
                            bgcolor: "#0c7d9c"
                          }
                        }}
                      >
                        Give Feedback
                      </Button>
                    </Card>
                  </Grid>
                ))}
            </Grid>
          )}
        </Box>
      </Card>
    </Box>
  );
}