import React, { useState } from "react";

import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton,
  Divider,
  Avatar,
  Chip
} from "@mui/material";

import {
  EmailOutlined,
  LockOutlined,
  Visibility,
  VisibilityOff,
  HealthAndSafety,
  ArrowForward,
  MonitorHeart,
  Favorite,
  VerifiedUser
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ULogin() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async () => {

    axios.post(
      "http://localhost:7000/patient/Login",
      loginData
    )
      .then((res) => {

        if (res.data.success) {

          alert("Login Successful");

          localStorage.setItem(
            "UserToken",
            res.data.token
          );

          navigate("/Home");

        } else {

          alert("Invalid Credentials");

        }

      })
      .catch(() => {
        alert("Login Failed");
      });
  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #e6f7ff 0%, #eef9ff 50%, #f7fcff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
        overflow: "hidden",
        position: "relative"
      }}
    >

      {/* BACKGROUND GLOW */}

      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "#13a0aa33",
          top: -120,
          left: -100,
          filter: "blur(70px)"
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#00d4ff22",
          bottom: -100,
          right: -80,
          filter: "blur(70px)"
        }}
      />

      {/* MAIN CARD */}

      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "1150px",
          minHeight: "680px",
          borderRadius: "34px",
          overflow: "hidden",
          display: "flex",
          flexDirection: {
            xs: "column",
            md: "row"
          },
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.5)",
          boxShadow: "0 20px 70px rgba(0,0,0,0.08)"
        }}
      >

        {/* LEFT SIDE */}

        <Box
          sx={{
            flex: 1,
            position: "relative",
            display: {
              xs: "none",
              md: "flex"
            },
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
            p: 5,

            background:
              "linear-gradient(135deg, #139aa4c9 0%, #13a0aad5 45%, #13a0aa82 100%)"
          }}
        >

          {/* GLOW EFFECTS */}

          <Box
            sx={{
              position: "absolute",
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "#13a0aa55",
              top: -100,
              right: -80,
              filter: "blur(70px)"
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 250,
              height: 250,
              borderRadius: "50%",
              background: "#00d4ff22",
              bottom: -60,
              left: -60,
              filter: "blur(70px)"
            }}
          />

          {/* GRID EFFECT */}

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />

          {/* HEARTBEAT */}

          <Box
            sx={{
              position: "absolute",
              bottom: 100,
              left: 0,
              width: "100%",
              opacity: 0.18
            }}
          >

            <svg
              viewBox="0 0 1200 200"
              style={{
                width: "100%"
              }}
            >
              <path
                d="
                M0 100
                L120 100
                L170 50
                L220 160
                L270 70
                L320 100
                L420 100
                L470 45
                L520 150
                L570 80
                L650 100
                L1200 100
                "
                stroke="#00e0ff"
                strokeWidth="4"
                fill="none"
              />
            </svg>

          </Box>

          {/* TOP CONTENT */}

          <Box
            sx={{
              position: "relative",
              zIndex: 2
            }}
          >

            <Chip
              label="Next Generation Healthcare"
              sx={{
                bgcolor: "rgba(255,255,255,0.08)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(18px)",
                fontWeight: 600,
                mb: 2
              }}
            />

            <Typography
              variant="h3"
              sx={{
                color: "white",
                fontWeight: 800,
                lineHeight: 1.2,
                mb: 1
              }}
            >
              Smart Healthcare
              <br />
              Starts Here.
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.72)",
                lineHeight: 1.9,
                maxWidth: "430px",
                fontSize: "15px"
              }}
            >
              Access doctors, manage appointments,
              track medical records, and experience
              seamless digital healthcare with advanced
              technology and secure patient care.
            </Typography>

          </Box>

          {/* FLOATING CARDS */}

          <Box
            sx={{
              position: "relative",
              height: "280px",
              zIndex: 2
            }}
          >

            {/* CARD 1 */}

            <Paper
              elevation={0}
              sx={{
                position: "absolute",
                top: 0,
                right: 20,
                width: "260px",
                p: 1.5,
                borderRadius: "26px",
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgb(39, 143, 184)",
                color: "white"
              }}
            >

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2
                }}
              >

                <Typography fontWeight={700}>
                  Heart Analytics
                </Typography>

                <MonitorHeart />

              </Box>

              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  mb: 1
                }}
              >
                72
              </Typography>

              <Typography
                sx={{
                  opacity: 0.7,
                  fontSize: "14px",
                  mb: 2
                }}
              >
                bpm healthy rate
              </Typography>

              <Box
                sx={{
                  height: "6px",
                  borderRadius: "10px",
                  background:
                    "linear-gradient(to right, #00e0ff, #13a0aa)"
                }}
              />

            </Paper>

            {/* CARD 2 */}

            <Paper
              elevation={0}
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "300px",
                p: 2.5,
                borderRadius: "26px",
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgb(39, 143, 184)",
                color: "white",
                animation: "fadeUp 0.6s ease"
              }}
            >

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  mb: 2
                }}
              >

                <Avatar
                  sx={{
                    bgcolor: "#13a0aa"
                  }}
                >
                  <VerifiedUser />
                </Avatar>

                <Box>

                  <Typography fontWeight={700}>
                    Secure Healthcare
                  </Typography>

                  <Typography
                    sx={{
                      opacity: 0.7,
                      fontSize: "13px"
                    }}
                  >
                    Protected medical information
                  </Typography>

                </Box>

              </Box>

              <Divider
                sx={{
                  borderColor: "rgba(255,255,255,0.08)",
                  mb: 2
                }}
              />

              <Typography
                sx={{
                  opacity: 0.75,
                  lineHeight: 1.8,
                  fontSize: "14px"
                }}
              >
                Trusted by healthcare professionals
                and patients for secure appointment
                and record management.
              </Typography>

            </Paper>

            {/* SMALL CARD */}

            <Paper
              elevation={0}
              sx={{
                position: "absolute",
                right: 50,
                bottom: 50,
                px: 2,
                py: 1.5,
                borderRadius: "18px",
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgb(39, 143, 184)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1.5
              }}
            >

              <Favorite
                sx={{
                  color: "#00e0ff"
                }}
              />

              <Box>

                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "13px"
                  }}
                >
                  24/7 Support
                </Typography>

                <Typography
                  sx={{
                    fontSize: "11px",
                    opacity: 0.7
                  }}
                >
                  Always available
                </Typography>

              </Box>

            </Paper>

          </Box>

        </Box>

        {/* RIGHT SIDE */}

        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: {
              xs: 3,
              md: 1
            },
            position: "relative"
          }}
        >

          <Box
            sx={{
              width: "100%",
              maxWidth: "420px"
            }}
          >

            {/* LOGO */}

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mb: 3
              }}
            >

              <Avatar
                sx={{
                  width: 78,
                  height: 78,
                  background:
                    "linear-gradient(135deg, #13a0aa, #0f8b94)",
                  boxShadow:
                    "0 12px 30px rgba(19,160,170,0.35)"
                }}
              >
                <HealthAndSafety sx={{ fontSize: 42 }} />
              </Avatar>

            </Box>

            {/* TITLE */}

            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                fontWeight: 800,
                color: "#13313c",
                mb: 1
              }}
            >
              Welcome Back
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "#6b7280",
                mb: 2
              }}
            >
              Sign in to continue your healthcare journey
            </Typography>

            {/* EMAIL */}

            <Typography
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#374151"
              }}
            >
              Email Address
            </Typography>

            <TextField
              fullWidth
              name="email"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlined sx={{ color: "#13a0aa" }} />
                  </InputAdornment>
                )
              }}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(12px)",
                  height: "58px"
                }
              }}
            />

            {/* PASSWORD */}

            <Typography
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#374151"
              }}
            >
              Password
            </Typography>

            <TextField
              fullWidth
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: "#13a0aa" }} />
                  </InputAdornment>
                ),

                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {
                        showPassword
                          ? <VisibilityOff />
                          : <Visibility />
                      }
                    </IconButton>
                  </InputAdornment>
                )
              }}
              sx={{
                mb: 1,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(12px)",
                  height: "58px"
                }
              }}
            />

            {/* FORGOT PASSWORD */}

            <Typography
              sx={{
                textAlign: "right",
                color: "#13a0aa",
                fontWeight: 700,
                cursor: "pointer",
                mb: 2,
                fontSize: "14px"
              }}
            >
              Forgot Password?
            </Typography>

            {/* BUTTON */}

            <Button
              fullWidth
              variant="contained"
              onClick={handleLogin}
              endIcon={<ArrowForward />}
              sx={{
                py: 1.7,
                borderRadius: "18px",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 700,
                background:
                  "linear-gradient(135deg, #13a0aa 0%, #0d7f88 100%)",
                boxShadow:
                  "0 12px 30px rgba(19,160,170,0.3)",

                "&:hover": {
                  background:
                    "linear-gradient(135deg, #0f8b94 0%, #0b6c74 100%)"
                }
              }}
            >
              Sign In
            </Button>

            <Divider sx={{ my: 4 }}>
              <Typography
                sx={{
                  color: "#9ca3af",
                  fontSize: "14px"
                }}
              >
                OR
              </Typography>
            </Divider>

            {/* SIGN UP */}

            <Typography
              sx={{
                textAlign: "center",
                color: "#6b7280"
              }}
            >
              Don’t have an account?
            </Typography>

            <Button
              fullWidth
              onClick={() => navigate("/URegister")}
              sx={{
                mt: 1,
                py: 1.3,
                borderRadius: "16px",
                textTransform: "none",
                fontWeight: 700,
                color: "#13a0aa"
              }}
            >
              Create New Account
            </Button>

          </Box>

        </Box>

      </Paper>

    </Box>
  );
}