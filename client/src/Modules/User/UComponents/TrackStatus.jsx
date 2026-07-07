import React, { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Grid,
    Card,
    Avatar,
    Collapse,
    Divider,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    TextField,
    InputAdornment,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LockIcon from "@mui/icons-material/Lock";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TagIcon from "@mui/icons-material/Tag";

export default function TrackStatus() {
    const [appointments, setAppointments] = useState([]);
    const [openPayment, setOpenPayment] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [qrOpen, setQrOpen] = useState(false);
    const [txnId, setTxnId] = useState("");
    const [txnError, setTxnError] = useState("");
    const [feedbackMap, setFeedbackMap] = useState({});
    const navigate = useNavigate();
    const token = localStorage.getItem("UserToken");

    // const fetchAppointments = () => {
    //     axios
    //         .get("http://localhost:7000/appointment/getpatientappointments", {
    //             headers: { "auth-token": token },
    //         })
    //         .then((res) => {
    //             setAppointments(res.data.allappointments || []);
    //         })
    //         .catch(console.error);
    // };

    const fetchAppointments = async () => {
        try {
            const res = await axios.get(
                "http://localhost:7000/appointment/getpatientappointments",
                { headers: { "auth-token": token } }
            );

            const apps = res.data.allappointments || [];
            setAppointments(apps);

            // 🔥 CHECK FEEDBACK FOR EACH
            const feedbackStatus = {};

            await Promise.all(
                apps.map(async (a) => {
                    try {
                        const f = await axios.get(
                            `http://localhost:7000/feedback/checkFeedbackExists/${a._id}`
                        );
                        feedbackStatus[a._id] = f.data.exists;
                    } catch {
                        feedbackStatus[a._id] = false;
                    }
                })
            );

            setFeedbackMap(feedbackStatus);

        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }
        fetchAppointments();
    }, [token, navigate]);

    // ✅ Close dialog properly
    const handleClose = () => {
        setOpenPayment(false);
        setQrOpen(false);
        setTxnId("");
        setTxnError("");
        setSelectedAppointment(null);
    };

    // ✅ COD Payment
    const handleCOD = async () => {
        try {
            await axios.post("http://localhost:7000/payment/create-payment", {
                appointmentId: selectedAppointment._id,
                amount: selectedAppointment.consultationFee || 500,
                paymentMode: "COD",
            });
            alert("Pay at hospital selected");
            handleClose();
            fetchAppointments();
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Scan Payment Confirm
    const handleScanConfirm = async () => {
        if (!txnId.trim()) {
            setTxnError("Please enter your transaction ID");
            return;
        }
        try {
            await axios.post("http://localhost:7000/payment/create-payment", {
                appointmentId: selectedAppointment._id,
                amount: selectedAppointment.consultationFee || 500,
                paymentMode: "SCAN",
                transactionId: txnId,
            });
            alert("Payment successful");
            setAppointments(prev =>
                prev.map(a =>
                    a._id === selectedAppointment._id
                        ? { ...a, isPaid: true }
                        : a
                )
            );
            handleClose();
            fetchAppointments();
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Status Chip
    const getStatusChip = (status) => {
        const styles = {
            Approved: { color: "#2e7d32", bg: "#e8f5e9" },
            Pending: { color: "#ed6c02", bg: "#fff3e0" },
            Rejected: { color: "#d32f2f", bg: "#fdecea" },
            Completed: { color: "#1565c0", bg: "#e3f2fd" },
        };
        const s = styles[status] || styles.Pending;
        return (
            <Chip
                label={status}
                sx={{ color: s.color, backgroundColor: s.bg, fontWeight: 600 }}
            />
        );
    };

    const total = appointments.length;
    const approved = appointments.filter((a) => a.status === "Approved").length;
    const pending = appointments.filter((a) => a.status === "Pending").length;



    return (
        <Box
            sx={{
                p: 4,
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #e3f2fd 0%, #f1f8f9 50%, #e0f7fa 100%)",
            }}
        >
            {/* Animation */}
            <style>
                {`
      @keyframes fadeUp {
        from {opacity:0; transform:translateY(20px)}
        to {opacity:1; transform:translateY(0)}
      }
    `}
            </style>

            <Typography
                variant="h4"
                sx={{
                    fontWeight: 800,
                    mb: 4,
                    color: "#055b6b",
                    letterSpacing: 0.5,
                }}
            >
                My Appointment Status
            </Typography>

            {/* ===== SUMMARY CARDS ===== */}
            <Grid container spacing={3} mb={4}>
                {[
                    {
                        label: "Total",
                        value: total,
                        color: "#1976d2",
                        icon: <EventAvailableIcon />,
                    },
                    {
                        label: "Approved",
                        value: approved,
                        color: "#2e7d32",
                        icon: <CheckCircleIcon />,
                    },
                    {
                        label: "Pending",
                        value: pending,
                        color: "#ed6c02",
                        icon: <PendingActionsIcon />,
                    },
                ].map((item, i) => (
                    <Grid item xs={12} md={4} key={i}>
                        <Card
                            sx={{
                                p: 3,
                                borderRadius: "18px",
                                background: `linear-gradient(135deg, ${alpha(
                                    item.color,
                                    0.15
                                )}, #fff)`,
                                backdropFilter: "blur(10px)",
                                boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                                transition: "0.3s",
                                animation: "fadeUp 0.4s ease",
                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
                                },
                            }}
                        >
                            <Box display="flex" alignItems="center" gap={2}>
                                <Avatar
                                    sx={{
                                        background: item.color,
                                        width: 48,
                                        height: 48,
                                    }}
                                >
                                    {item.icon}
                                </Avatar>

                                <Box>
                                    <Typography
                                        sx={{ fontSize: 14, color: "text.secondary" }}
                                    >
                                        {item.label}
                                    </Typography>
                                    <Typography
                                        variant="h5"
                                        sx={{ fontWeight: 800, color: item.color }}
                                    >
                                        {item.value}
                                    </Typography>
                                </Box>
                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* ===== TABLE CARD WRAPPER ===== */}
            <Card
                sx={{
                    mt: 5,
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                }}
            >
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow
                                sx={{
                                    background:
                                        "linear-gradient(90deg, #055b6b, #13a0aa)",
                                }}
                            >
                                {["#", "Patient", "Date", "Doctor", "Status"].map(
                                    (h, i) => (
                                        <TableCell
                                            key={i}
                                            sx={{
                                                color: "#fff",
                                                fontWeight: 700,
                                                fontSize: 14,
                                            }}
                                        >
                                            {h}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {appointments.map((data, index) => (
                                <TableRow
                                    key={data._id}
                                    sx={{
                                        transition: "0.3s",
                                        "&:nth-of-type(even)": {
                                            background: "#f9fcfd",
                                        },
                                        "&:hover": {
                                            background: "#e6f7f9",
                                            transform: "scale(1.01)",
                                        },
                                    }}
                                >
                                    <TableCell>{index + 1}</TableCell>

                                    <TableCell>
                                        <Typography fontWeight={600}>
                                            {data.name}
                                        </Typography>
                                    </TableCell>

                                    <TableCell>{data.date}</TableCell>

                                    <TableCell>
                                        <Chip
                                            label={`${data.doctorId?.name}`}
                                            sx={{
                                                background: "#eef7fb",
                                                color: "#055b6b",
                                                fontWeight: 600,
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell>
                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="space-between"
                                            gap={1}
                                        >
                                            {/* STATUS */}
                                            <Chip
                                                label={data.status}
                                                sx={{
                                                    fontWeight: 700,
                                                    borderRadius: "20px",
                                                    px: 1.5,
                                                    background:
                                                        data.status === "Approved"
                                                            ? "#e8f5e9"
                                                            : data.status === "Pending"
                                                                ? "#fff3e0"
                                                                : data.status === "Rejected"
                                                                    ? "#fdecea"
                                                                    : "#e3f2fd",
                                                    color:
                                                        data.status === "Approved"
                                                            ? "#2e7d32"
                                                            : data.status === "Pending"
                                                                ? "#ed6c02"
                                                                : data.status === "Rejected"
                                                                    ? "#d32f2f"
                                                                    : "#1565c0",
                                                }}
                                            />

                                            {/* ACTION BUTTONS */}
                                            {/* PAY NOW */}
                                            {data.status === "Approved" && !data.isPaid && (
                                                <Button
                                                    size="small"
                                                    variant="contained"
                                                    onClick={() => {
                                                        setSelectedAppointment(data);
                                                        setOpenPayment(true);
                                                    }}
                                                    sx={{ml:1, borderRadius: "20px", px: 2, fontSize: 12, fontWeight: 600, textTransform: "none", whiteSpace: "nowrap", background: "linear-gradient(90deg, #055b6b, #13a0aa)", "&:hover": { transform: "scale(1.05)", boxShadow: "0 6px 20px rgba(5,91,107,0.4)", }, }}
                                                >
                                                    Pay Now
                                                </Button>
                                            )}

                                            {/* GIVE FEEDBACK */}
                                            {data.status === "Completed" && !data.feedbackGiven && (
                                                <Button
                                                sx={{ml:1,borderRadius: "20px", px: 2, fontSize: 12, fontWeight: 600, textTransform: "none", whiteSpace: "nowrap", background: "linear-gradient(90deg, #abe6f0, #13a0aa)", "&:hover": { transform: "scale(1.05)", boxShadow: "0 6px 20px rgba(5,91,107,0.4)", }, }}
                                                    size="small"
                                                    variant="outlined"
                                                    onClick={() => navigate(`/Feedback/${data._id}`)}
                                                >
                                                    Give Feedback
                                                </Button>
                                            )}

                                            {/* VIEW FEEDBACK */}
                                            {data.feedbackGiven && (
                                                <Button
                                                sx={{ ml:1,borderRadius: "20px", px: 2, fontSize: 12, fontWeight: 600, textTransform: "none", whiteSpace: "nowrap", background: "linear-gradient(90deg, #055b6b, #13a0aa)", "&:hover": { transform: "scale(1.05)", boxShadow: "0 6px 20px rgba(5,91,107,0.4)", }, }}
                                                    size="small"
                                                    variant="contained"
                                                // onClick={() => navigate(`/ViewFeedback/${data._id}`)}
                                                >
                                                    Feedback Given
                                                </Button>
                                            )}
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>
            <Dialog
                open={openPayment}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        width: 380,
                        boxShadow: "0 24px 60px rgba(0,0,0,0.15)",
                        overflow: "hidden",
                    },
                }}
            >
                {/* Header */}
                <DialogTitle sx={{ pb: 0, pt: 2.5, px: 3 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                        <Box>
                            <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#1a2e35" }}>
                                Select payment mode
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#7a9099", mt: 0.3, fontSize: 12 }}>
                                Choose how you'd like to pay
                            </Typography>
                        </Box>
                        <IconButton
                            size="small"
                            onClick={handleClose}
                            sx={{
                                border: "0.5px solid rgba(0,0,0,0.1)",
                                width: 28,
                                height: 28,
                                mt: 0.3,
                                "&:hover": { background: "#f3f6f7" }
                            }}
                        >
                            <CloseIcon sx={{ fontSize: 15, color: "#7a9099" }} />
                        </IconButton>
                    </Box>
                </DialogTitle>

                <DialogContent sx={{ px: 3, pt: 2, pb: 3 }}>
                    <Box display="flex" flexDirection="column" gap={1.5}>

                        {/* ── COD BUTTON ── */}
                        <Button
                            fullWidth
                            onClick={handleCOD}
                            sx={{
                                border: "0.5px solid rgba(0,0,0,0.12)",
                                borderRadius: "14px",
                                p: 1.5,
                                justifyContent: "flex-start",
                                gap: 1.5,
                                background: "#fff",
                                textTransform: "none",
                                transition: "all 0.2s ease",
                                "&:hover": {
                                    background: "#f3f8f9",
                                    borderColor: "rgba(5,91,107,0.3)",
                                    transform: "translateY(-1px)",
                                    boxShadow: "0 4px 16px rgba(5,91,107,0.08)",
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: "10px",
                                    background: "#f0f7f9",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                <LocalHospitalIcon sx={{ color: "#055b6b", fontSize: 20 }} />
                            </Box>
                            <Box textAlign="left" flex={1}>
                                <Typography sx={{ fontWeight: 600, fontSize: 14, color: "#1a2e35" }}>
                                    Pay at hospital
                                </Typography>
                                <Typography variant="caption" sx={{ color: "#7a9099" }}>
                                    Pay now
                                </Typography>
                            </Box>
                            <ChevronRightIcon sx={{ color: "#b0c4ca", fontSize: 18 }} />
                        </Button>

                        {/* ── SCAN & PAY BUTTON ── */}
                        <Button
                            fullWidth
                            onClick={() => { setQrOpen(!qrOpen); setTxnError(""); }}
                            sx={{
                                borderRadius: "14px",
                                p: 1.5,
                                justifyContent: "flex-start",
                                gap: 1.5,
                                background: "#055b6b",
                                textTransform: "none",
                                transition: "all 0.2s ease",
                                "&:hover": {
                                    background: "#13a0aa",
                                    transform: "translateY(-1px)",
                                    boxShadow: "0 8px 24px rgba(5,91,107,0.3)",
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: "10px",
                                    background: "rgba(255,255,255,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                <QrCodeScannerIcon sx={{ color: "#7de8ef", fontSize: 20 }} />
                            </Box>
                            <Box textAlign="left" flex={1}>
                                <Typography sx={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>
                                    Scan &amp; pay
                                </Typography>
                                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.65)" }}>
                                    UPI / QR code
                                </Typography>
                            </Box>
                            <ChevronRightIcon
                                sx={{
                                    color: "rgba(255,255,255,0.5)",
                                    fontSize: 18,
                                    transform: qrOpen ? "rotate(90deg)" : "rotate(0deg)",
                                    transition: "transform 0.25s ease",
                                }}
                            />
                        </Button>

                        {/* ── QR + TXN PANEL ── */}
                        <Collapse in={qrOpen} timeout={280}>
                            <Box
                                sx={{
                                    background: "#f3f8f9",
                                    border: "0.5px solid rgba(5,91,107,0.15)",
                                    borderRadius: "14px",
                                    p: 2.5,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 1.5,
                                }}
                            >
                                {/* Secure badge */}
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.5,
                                        background: "rgba(5,91,107,0.08)",
                                        borderRadius: "99px",
                                        px: 1.5,
                                        py: 0.4,
                                        alignSelf: "flex-start",
                                    }}
                                >
                                    <CheckCircleIcon sx={{ fontSize: 12, color: "#055b6b" }} />
                                    <Typography sx={{ fontSize: 11, color: "#055b6b", fontWeight: 600 }}>
                                        Secure payment
                                    </Typography>
                                </Box>

                                {/* QR image */}
                                <Box
                                    sx={{
                                        width: 140,
                                        height: 140,
                                        borderRadius: "12px",
                                        border: "0.5px solid rgba(0,0,0,0.1)",
                                        background: "#fff",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        overflow: "hidden",
                                        p: 1,
                                    }}
                                >
                                    <img
                                        src="/qr.png"
                                        alt="QR"
                                        width={150}
                                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                        onError={(e) => {
                                            e.target.style.display = "none";
                                            e.target.nextSibling.style.display = "flex";
                                        }}
                                    />
                                    {/* Fallback */}
                                    <Box
                                        sx={{
                                            display: "none",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 0.5,
                                            width: "100%",
                                            height: "100%",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <QrCodeScannerIcon sx={{ fontSize: 60, color: "#055b6b" }} />
                                        <Typography sx={{ fontSize: 10, color: "#7a9099" }}>qr.png</Typography>
                                    </Box>
                                </Box>

                                <Typography sx={{ fontSize: 12, color: "#4a7080", textAlign: "center" }}>
                                    Pay to{" "}
                                    <Box component="span" sx={{ fontWeight: 700, color: "#055b6b" }}>
                                        HealthConnect@upi
                                    </Box>
                                </Typography>

                                {/* Transaction ID field */}
                                <Box sx={{ width: "100%", mt: 0.5 }}>
                                    <Typography sx={{ fontSize: 12, fontWeight: 600, color: "#1a2e35", mb: 0.8 }}>
                                        Enter transaction ID
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Transaction ID"
                                        placeholder="e.g. TXN123456789"
                                        value={txnId}
                                        onChange={(e) => { setTxnId(e.target.value); setTxnError(""); }}
                                        error={!!txnError}
                                        helperText={txnError}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <TagIcon sx={{ fontSize: 16, color: "#055b6b" }} />
                                                </InputAdornment>
                                            ),
                                        }}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: "10px",
                                                background: "#fff",
                                                fontSize: 13,
                                                "& fieldset": { borderColor: "rgba(5,91,107,0.25)" },
                                                "&:hover fieldset": { borderColor: "#055b6b" },
                                                "&.Mui-focused fieldset": { borderColor: "#055b6b", borderWidth: "1.5px" },
                                            },
                                            "& .MuiFormHelperText-root": { fontSize: 11, ml: 0.5 },
                                        }}
                                    />
                                </Box>

                                {/* Confirm button */}
                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={handleScanConfirm}
                                    sx={{
                                        background: "#055b6b",
                                        color: "#fff",
                                        borderRadius: "10px",
                                        textTransform: "none",
                                        fontWeight: 600,
                                        fontSize: 13,
                                        py: 1,
                                        boxShadow: "none",
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                            background: "#13a0aa",
                                            boxShadow: "0 6px 20px rgba(5,91,107,0.25)",
                                        },
                                    }}
                                >
                                    Confirm payment
                                </Button>
                            </Box>
                        </Collapse>

                        <Divider sx={{ borderColor: "rgba(0,0,0,0.06)", my: 0.5 }} />

                        {/* Security note */}
                        <Box display="flex" alignItems="center" justifyContent="center" gap={0.6}>
                            <LockIcon sx={{ fontSize: 11, color: "#b0c4ca" }} />
                            <Typography sx={{ fontSize: 11, color: "#b0c4ca" }}>
                                256-bit encrypted &amp; secure payments
                            </Typography>
                        </Box>

                    </Box>
                </DialogContent>
            </Dialog>
        </Box >
    )
}