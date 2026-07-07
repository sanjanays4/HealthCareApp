import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import SpaceDashboardOutlinedIcon from '@mui/icons-material/SpaceDashboardOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import FeedbackOutlinedIcon from '@mui/icons-material/FeedbackOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import { Link, Outlet } from 'react-router-dom';
import { Logout } from '@mui/icons-material';
import { Divider } from '@mui/material';

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    backgroundColor: '#e0f2f1', // Light teal background to match theme
    minHeight: '100vh',
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
        },
      },
    ],
  }),
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  backgroundColor: '#ffffff', // Clean white AppBar
  color: '#004d40', // Dark teal text
  boxShadow: '0 2px 10px rgba(0, 77, 64, 0.08)',
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(['margin', 'width'], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

export default function Sidebar() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open} elevation={0} sx={{ borderBottom: '1px solid #b2dfdb' }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              { mr: 2 },
              open && { display: 'none' },
            ]}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 800, letterSpacing: 1 }}>
            HealthConnect Admin Portal
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#ffffff',
            borderRight: '1px solid #b2dfdb',
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose} sx={{ color: '#00796b' }}>
            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </DrawerHeader>

        <Box
          sx={{
            width: 240,
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            p: 2
          }}
        >
          <Box>
            <List sx={{ px: 1 }}>
              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/Home"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <SpaceDashboardOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="DASHBOARD" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/ViewDoctor"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <CategoryOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="DOCTORS" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/ViewPatient/"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <PersonOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="PATIENTS" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/ViewDepartment/"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <PersonOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="DEPARTMENTS" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/ViewAppointments"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <TimelineOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="APPOINTMENTS" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/ViewPayments"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <PaymentOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="PAYMENTS" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to={"/Admin/ViewFeedback"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#e0f2f1' } }}>
                  <ListItemIcon sx={{ color: '#00796b' }}>
                    <FeedbackOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="FEEDBACK" primaryTypographyProps={{ fontWeight: 600, color: '#004d40', fontSize: '0.85rem' }} />
                </ListItemButton>
              </ListItem>
              
            </List>
          </Box>
          <Box sx={{ mt: "auto" }}>
            <Divider sx={{ mb: 0.5 }} />
            <List>
            <ListItem disablePadding>
              <ListItemButton component={Link} to={"/Admin"} sx={{ borderRadius: '8px', mb: 0.5, '&:hover': { bgcolor: '#fca8a8' } }}>
                <ListItemIcon sx={{ color: '#ff0000' }}>
                  <Logout />
                </ListItemIcon>
                <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 600, color: '#ec7d7d', fontSize: '0.85rem' }} />
              </ListItemButton>
            </ListItem>
            </List>
          </Box>
        </Box>

      </Drawer>
      <Main open={open}>
        <DrawerHeader />
        <Outlet />
      </Main>
    </Box >
  );
}
