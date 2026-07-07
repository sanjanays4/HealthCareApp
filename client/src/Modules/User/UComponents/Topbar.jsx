import * as React from 'react';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';

import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

import {
  Link,
  useNavigate,
  Outlet,
  useParams
} from "react-router-dom";
import { HealthAndSafety } from '@mui/icons-material';


const pages = [
  { name: 'Home', path: '/Home' },
  { name: 'Doctors', path: '/ViewDoctors' },
  // { name: 'Make appointment', path:  `/BookAppointments` },
  { name: 'My appointments', path: '/TrackStatus' },
  // { name: 'Feedback', path: '/Feedback' },
  { name: 'FAQ', path: '/FAQ' }
];

function Topbar() {

  const token = localStorage.getItem('UserToken');

  const settings = token
    ? ['Profile', 'Logout']
    : ['Login'];

  const [anchorElNav, setAnchorElNav] =
    React.useState(null);

  const [anchorElUser, setAnchorElUser] =
    React.useState(null);

  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleSettings = (setting) => {

    handleCloseUserMenu();

    if (setting === 'Logout') {

      localStorage.removeItem("UserToken");

      alert("Logged out successfully");

      navigate("/");

    }

    else if (setting === 'Profile') {

      navigate('/Myprofile');

    }

    else if (setting === 'Login') {

      navigate('/');

    }

  };

  return (
    <>

      {/* APPBAR */}

      <AppBar
        position="sticky"
        sx={{
          background: "#fff",
          borderBottom:
            "1px solid rgba(19,160,170,0.12)",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.04)"
        }}
      >

        <Container maxWidth="xl">

          <Toolbar
            disableGutters
            sx={{
              height: 70,
              display: "flex",
              justifyContent: "space-between",
              px: 2
            }}
          >

            {/* LEFT SECTION */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5
              }}
            >

              {/* LOGO ICON */}

             <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mb: 1
              }}
            >

              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  background:
                    "linear-gradient(135deg, #13a0aa, #0f8b94)",
                  boxShadow:
                    "0 12px 30px rgba(19,160,170,0.35)"
                }}
              >
                <HealthAndSafety sx={{ fontSize: 30 }} />
              </Avatar>

            </Box>

              {/* LOGO TEXT */}

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#13a0aa",
                  letterSpacing: ".03rem",
                  display: {
                    xs: "none",
                    sm: "flex"
                  }
                }}
              >
                HealthConnect
              </Typography>

            </Box>

            {/* MOBILE MENU */}

            <Box
              sx={{
                flexGrow: 1,
                display: {
                  xs: 'flex',
                  md: 'none'
                },
                justifyContent: "center"
              }}
            >

              <IconButton
                onClick={handleOpenNavMenu}
              >
                <MenuIcon
                  sx={{
                    color: "#13a0aa"
                  }}
                />
              </IconButton>

              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
              >

                {pages.map((page) => (

                  <MenuItem
                    key={page.name}
                    onClick={handleCloseNavMenu}
                  >

                    <Typography
                      component={Link}
                      to={page.path}
                      sx={{
                        textDecoration: 'none',
                        color: '#13a0aa',
                        fontWeight: 600
                      }}
                    >
                      {page.name}
                    </Typography>

                  </MenuItem>

                ))}

              </Menu>

            </Box>

            {/* DESKTOP MENU */}

            <Box
              sx={{
                flexGrow: 1,
                display: {
                  xs: 'none',
                  md: 'flex'
                },
                justifyContent: "center",
                gap: 2
              }}
            >

              {pages.map((page) => (

                <Button
                  key={page.name}
                  component={Link}
                  to={page.path}
                  sx={{
                    color: "#5a7080",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "14px",
                    px: 2.5,
                    borderRadius: "10px",
                    transition: "0.3s",

                    "&:hover": {
                      backgroundColor:
                        "rgba(19,160,170,0.08)",
                      color: "#13a0aa"
                    }
                  }}
                >
                  {page.name}
                </Button>

              ))}

            </Box>

            {/* PROFILE */}

            <Box sx={{ flexGrow: 0 }}>

              <Tooltip title="Open settings">

                <IconButton
                  onClick={handleOpenUserMenu}
                >

                  <Avatar
                    sx={{
                      background:
                        "linear-gradient(135deg,#13a0aa,#0f8b94)",
                      color: "#fff",
                      fontWeight: "bold",
                      width: 40,
                      height: 40,
                      boxShadow:
                        "0 4px 10px rgba(19,160,170,0.25)"
                    }}
                  >
                    U
                  </Avatar>

                </IconButton>

              </Tooltip>

              {/* USER MENU */}

              <Menu
                anchorEl={anchorElUser}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >

                {settings.map((setting) => (

                  <MenuItem
                    key={setting}
                    onClick={() =>
                      handleSettings(setting)
                    }
                    sx={{
                      minWidth: 140,

                      "&:hover": {
                        backgroundColor: "#eaf9fa",
                        color: "#13a0aa"
                      }
                    }}
                  >

                    <Typography
                      sx={{
                        fontWeight: 500
                      }}
                    >
                      {setting}
                    </Typography>

                  </MenuItem>

                ))}

              </Menu>

            </Box>

          </Toolbar>

        </Container>

      </AppBar>

      {/* PAGE CONTENT */}

      <Box sx={{ mt: 0 }}>

        <Outlet />

      </Box>

    </>
  );
}

export default Topbar;