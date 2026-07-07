import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  alpha,
  Paper,
  Chip,
  LinearProgress,
  Divider,
  Avatar,
  Stack
} from "@mui/material";

import { useEffect, useState } from "react";
import axios from "axios";

import GroupIcon from "@mui/icons-material/GroupRounded";
import MedicalServicesIcon from "@mui/icons-material/MedicalServicesRounded";
import AnalyticsIcon from "@mui/icons-material/AnalyticsRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

export default function AHome() {
  const [count, setCount] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    payments: 0,
    pendingAppointments: 0,
    pendingPayments: 0
  });

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const patientRes = await axios.get(
          "http://localhost:7000/patient/getpatient"
        );

        const doctorRes = await axios.get(
          "http://localhost:7000/doctor/getdoctor"
        );

        const appointmentRes = await axios.get(
          "http://localhost:7000/appointment/getappointment"
        );

        const paymentRes = await axios.get(
          "http://localhost:7000/payment/all"
        );

        const appointments =
          appointmentRes.data.allappointments || [];

        const payments = paymentRes.data.payments || [];

        const pendingAppointments = appointments.filter(
          (a) =>
            a.status === "Pending" ||
            a.status === "pending"
        ).length;

        const pendingPayments = payments.filter(
          (p) =>
            p.status === "Pending" ||
            p.status === "pending"
        ).length;

        setCount({
          patients: patientRes.data.allpatients?.length || 0,
          doctors: doctorRes.data.alldoctors?.length || 0,
          appointments: appointments.length || 0,
          payments: payments.length || 0,
          pendingAppointments,
          pendingPayments
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchDashboardStats();
  }, []);

  const stats = [
    {
      title: "Active Patients",
      value: count.patients,
      color: "#0f766e",
      icon: <GroupIcon sx={{ fontSize: 30 }} />,
      growth: "+12%"
    },
    {
      title: "Medical Staff",
      value: count.doctors,
      color: "#115e59",
      icon: <MedicalServicesIcon sx={{ fontSize: 30 }} />,
      growth: "+4%"
    },
    {
      title: "Appointments",
      value: count.appointments,
      color: "#0d9488",
      icon: <EventNoteRoundedIcon sx={{ fontSize: 30 }} />,
      growth: "+8%"
    },
    {
      title: "Payments",
      value: count.payments,
      color: "#134e4a",
      icon: <PaymentsRoundedIcon sx={{ fontSize: 30 }} />,
      growth: "+15%"
    }
  ];

  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#f4fbfa,#edf7f6,#f8fcfc)"
      }}
    >
      {/* HEADER */}
      <Box sx={{ mb: 5 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 900,
            color: "#134e4a",
            mb: 1
          }}
        >
          Hospital Dashboard
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#5b7c78",
            fontWeight: 500
          }}
        >
          Monitor hospital activities, payments and
          patient engagement in real-time.
        </Typography>
      </Box>

      {/* MAIN DASHBOARD */}
      <Grid container spacing={4}>
        {/* LEFT SIDE */}
        <Grid item xs={12} md={8}>
          {/* STATS CARDS */}
          <Grid container spacing={3}>
            {stats.map((stat) => (
              <Grid item xs={12} sm={6} key={stat.title}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: "28px",
                    background:
                      "rgba(255,255,255,0.82)",
                    backdropFilter: "blur(12px)",
                    border:
                      "1px solid rgba(0,0,0,0.04)",
                    boxShadow:
                      "0 10px 30px rgba(0,0,0,0.04)",
                    overflow: "hidden",
                    transition: "0.35s",
                    cursor: "pointer",

                    "&:hover": {
                      boxShadow: "0 14px 40px rgba(15,118,110,0.12)"
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 3
                      }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: alpha(
                            stat.color,
                            0.12
                          ),
                          color: stat.color,
                          width: 58,
                          height: 58
                        }}
                      >
                        {stat.icon}
                      </Avatar>

                      <Chip
                        label={stat.growth}
                        size="small"
                        icon={
                          <TrendingUpRoundedIcon
                            sx={{
                              fontSize:
                                "16px !important"
                            }}
                          />
                        }
                        sx={{
                          bgcolor: alpha(
                            stat.color,
                            0.12
                          ),
                          color: stat.color,
                          fontWeight: 700
                        }}
                      />
                    </Box>

                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 900,
                        color: "#134e4a"
                      }}
                    >
                      {stat.value}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 1,
                        color: "#5b7c78",
                        fontWeight: 600
                      }}
                    >
                      {stat.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* PENDING + REVENUE */}
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Pending Appointments */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: "28px",
                  background:
                    "rgba(255,255,255,0.82)",
                  backdropFilter: "blur(12px)",
                  border:
                    "1px solid rgba(0,0,0,0.04)",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.04)",
                  height: "100%"
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={3}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#134e4a"
                    }}
                  >
                    Pending Appointments
                  </Typography>

                  <PendingActionsRoundedIcon
                    sx={{
                      color: "#5b7c78"
                    }}
                  />
                </Stack>

                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 900,
                    color: "#52616b"
                  }}
                >
                  {count.pendingAppointments}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#6c8f8a",
                    mt: 1
                  }}
                >
                  Waiting for approval
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={
                    count.appointments
                      ? (count.pendingAppointments /
                        count.appointments) *
                      100
                      : 0
                  }
                  sx={{
                    mt: 4,
                    height: 10,
                    borderRadius: 10
                  }}
                />
              </Paper>
            </Grid>

            {/* Pending Payments */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: "28px",
                  background:
                    "rgba(255,255,255,0.82)",
                  backdropFilter: "blur(12px)",
                  border:
                    "1px solid rgba(0,0,0,0.04)",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.04)",
                  height: "100%"
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={3}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#134e4a"
                    }}
                  >
                    Pending Payments
                  </Typography>

                  <PaymentsRoundedIcon
                    sx={{
                      color: "#5b7c78"
                    }}
                  />
                </Stack>

                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 900,
                    color: "#52616b"
                  }}
                >
                  {count.pendingPayments}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#6c8f8a",
                    mt: 1
                  }}
                >
                  Yet to be completed
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={
                    count.payments
                      ? (count.pendingPayments /
                        count.payments) *
                      100
                      : 0
                  }
                  sx={{
                    mt: 4,
                    height: 10,
                    borderRadius: 10
                  }}
                />
              </Paper>
            </Grid>

            {/* Revenue */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: "28px",
                  background:
                    "linear-gradient(135deg,#0f766e,#134e4a)",
                  color: "white",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.08)",
                  height: "100%"
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    opacity: 0.9
                  }}
                >
                  Monthly Revenue
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    mt: 2
                  }}
                >
                  ₹ 2.4L
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    opacity: 0.8,
                    mt: 1
                  }}
                >
                  Revenue increased by 18%
                </Typography>

                <Box
                  sx={{
                    mt: 4,
                    display: "flex",
                    gap: 1,
                    alignItems: "end",
                    height: 80
                  }}
                >
                  {[40, 60, 50, 90, 70, 100].map(
                    (h, i) => (
                      <Box
                        key={i}
                        sx={{
                          flex: 1,
                          height: `${h}%`,
                          borderRadius: "10px",
                          bgcolor:
                            "rgba(255,255,255,0.25)"
                        }}
                      />
                    )
                  )}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* RIGHT SIDE */}
        <Grid item xs={12} md={4}>
          <Grid container spacing={3}>
            {/* MONTHLY REGISTRATIONS */}
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: "28px",
                  background:
                    "rgba(255,255,255,0.82)",
                  backdropFilter: "blur(12px)",
                  border:
                    "1px solid rgba(0,0,0,0.04)",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.04)"
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,
                    color: "#134e4a",
                    mb: 4
                  }}
                >
                  Monthly Patient Registrations
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "end",
                    gap: 1.5,
                    height: 180
                  }}
                >
                  {[45, 70, 55, 90, 120, 100].map(
                    (item, index) => (
                      <Box
                        key={index}
                        sx={{
                          flex: 1,
                          textAlign: "center"
                        }}
                      >
                        <Box
                          sx={{
                            height: item,
                            borderRadius:
                              "14px 14px 0 0",
                            background:
                              "linear-gradient(180deg,#5eead4,#0f766e)"
                          }}
                        />

                        <Typography
                          variant="caption"
                          sx={{
                            mt: 1,
                            display: "block",
                            color: "#5b7c78"
                          }}
                        >
                          {
                            [
                              "Mar",
                              "Apr",
                              "May",
                              "Jun",
                              "Jul",
                              "Aug"
                            ][index]
                          }
                        </Typography>
                      </Box>
                    )
                  )}
                </Box>
              </Paper>
            </Grid>

            {/* RECENT ACTIVITY */}
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: "28px",
                  background:
                    "rgba(255,255,255,0.82)",
                  backdropFilter: "blur(12px)",
                  border:
                    "1px solid rgba(0,0,0,0.04)",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.04)"
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,
                    color: "#134e4a",
                    mb: 2
                  }}
                >
                  Recent Activity
                </Typography>

                {[
                  "New patient registered",
                  "Doctor approved appointment",
                  "Payment received",
                  "Lab report uploaded"
                ].map((item, index) => (
                  <Box key={index}>
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      sx={{ py: 2 }}
                    >
                      <Avatar
                        sx={{
                          width: 42,
                          height: 42,
                          bgcolor: alpha("#0f766e", 0.12),
                          color: "#0f766e"
                        }}
                      >
                        <AnalyticsIcon fontSize="small" />
                      </Avatar>

                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            color: "#134e4a"
                          }}
                        >
                          {item}
                        </Typography>

                        <Typography
                          variant="caption"
                          sx={{
                            color: "#6c8f8a"
                          }}
                        >
                          5 mins ago
                        </Typography>
                      </Box>
                    </Stack>

                    {index !== 3 && <Divider />}
                  </Box>
                ))}
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box >
  );
}