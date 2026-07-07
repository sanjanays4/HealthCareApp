const express = require("express");
const router = express.Router();
const auth = require("../Middleware/Auth")

const {
  createPayment,
  getPaymentsByPatient,
  getAllPayments,
  updatePaymentStatus
} = require("../Controller/paymentController");

// Create payment (COD / SCAN)
router.post("/create-payment", createPayment);

// Get logged-in patient payments
router.get("/my-payments",auth, getPaymentsByPatient);

// Admin - get all payments
router.get("/all", getAllPayments);
router.put("/update-status/:id", updatePaymentStatus);
module.exports = router;