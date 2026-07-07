import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  TableContainer,
  Select,
  MenuItem,
  Chip,
  CircularProgress,
  Snackbar,
  Alert,
  alpha
} from "@mui/material";
import axios from "axios";

export default function ViewPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSnack, setOpenSnack] = useState(false);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:7000/payment/all");

      setPayments(res.data.payments || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:7000/payment/update-status/${id}`,
        { status }
      );

      setOpenSnack(true);
      fetchPayments();
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusChip = (status) => {
    return (
      <Chip
        label={status}
        color={status === "Paid" ? "success" : "warning"}
        size="small"
      />
    );
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 800, color: "#004d40" }}
        >
          Payment Management
        </Typography>
      </Box>

      {loading ? (
        <Box textAlign="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : payments.length === 0 ? (
        <Typography align="center" color="text.secondary">
          No payments found
        </Typography>
      ) : (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid #b2dfdb",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0, 77, 64, 0.05)"
          }}
        >
          <Table>
            {/* HEADER */}
            <TableHead sx={{ backgroundColor: "#f0fdfa" }}>
              <TableRow>
                <TableCell><b style={{ color: "#00796b" }}>SL.No</b></TableCell>
                <TableCell><b style={{ color: "#00796b" }}>Patient</b></TableCell>
                <TableCell><b style={{ color: "#00796b" }}>Amount</b></TableCell>
                <TableCell><b style={{ color: "#00796b" }}>Mode</b></TableCell>
                <TableCell><b style={{ color: "#00796b" }}>Status</b></TableCell>
                <TableCell><b style={{ color: "#00796b" }}>Update</b></TableCell>
              </TableRow>
            </TableHead>

            {/* BODY */}
            <TableBody>
              {payments.map((p, index) => (
                <TableRow
                  key={p._id}
                  sx={{
                    "&:hover": {
                      bgcolor: alpha("#e0f2f1", 0.5)
                    }
                  }}
                >
                  <TableCell sx={{ color: "#004d40", fontWeight: 600 }}>
                    {index + 1}
                  </TableCell>

                  <TableCell sx={{ color: "#004d40", fontWeight: 500 }}>
                    {p.appointmentId?.name || "N/A"}
                  </TableCell>

                  <TableCell sx={{ color: "text.secondary" }}>
                    ₹{p.amount}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={p.paymentMode}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        bgcolor:
                          p.paymentMode === "SCAN"
                            ? alpha("#00796b", 0.1)
                            : alpha("#999", 0.1),
                        color:
                          p.paymentMode === "SCAN"
                            ? "#00796b"
                            : "#555"
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    {getStatusChip(p.paymentStatus)}
                  </TableCell>

                  <TableCell>
                    <Select
                      value={p.paymentStatus}
                      disabled={p.paymentStatus === "Paid"}
                      onChange={(e) =>
                        handleStatusChange(p._id, e.target.value)
                      }
                      size="small"
                      sx={{
                        borderRadius: "8px",
                        bgcolor: "#f9f9f9"
                      }}
                    >
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Paid">Paid</MenuItem>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* SNACKBAR */}
      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
      >
        <Alert severity="success" variant="filled">
          Payment updated successfully
        </Alert>
      </Snackbar>
    </Box>
  );
}