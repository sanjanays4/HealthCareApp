const Payment = require("../Model/payment_model");
const Appointment = require("../Model/Appointment_model");

// ✅ CREATE PAYMENT
const createPayment = async (req, res) => {
  try {
    const { appointmentId, amount, paymentMode, transactionId } = req.body;

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const existingPayment = await Payment.findOne({ appointmentId });
    if (existingPayment) {
      return res.status(400).json({ message: "Payment already done" });
    }

    let paymentStatus = "Pending";

    if (paymentMode === "SCAN") {
      if (!transactionId) {
        return res.status(400).json({ message: "Transaction ID required" });
      }
      paymentStatus = "Paid";
    }

    const payment = new Payment({
      appointmentId,
      patientId: appointment.patientId,
      amount,
      paymentMode,
      paymentStatus,
      transactionId
    });

    await payment.save();

    // ✅ Update appointment BEFORE sending response
    await Appointment.findByIdAndUpdate(appointmentId, {
      isPaid: paymentStatus === "Paid",
      status: paymentStatus === "Paid" ? "Completed" : "Approved"
    });

    return res.status(201).json({
      message: "Payment created successfully",
      payment
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
};



// ✅ GET PAYMENTS BY PATIENT
const getPaymentsByPatient = async (req, res) => {
  try {
    const pid= req.userid
    const payments = await Payment.find({
      patientId: pid
    }).populate("appointmentId");

    res.json(payments);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// ✅ ADMIN - GET ALL PAYMENTS
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("appointmentId")
      .populate("patientId");

    res.status(200).json({
      message: "Payments fetched",
      payments   // ✅ send as object
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatus = ["Pending", "Paid"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    // ✅ Update payment
    payment.paymentStatus = status;
    await payment.save();

    // ✅ If paid → update appointment
    if (status === "Paid") {
      await Appointment.findByIdAndUpdate(payment.appointmentId, {
        isPaid: true,
        status: "Completed"
      });
    }

    res.json({ message: "Payment updated", payment });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
module.exports = {
  createPayment,
  getPaymentsByPatient,
  getAllPayments,
  updatePaymentStatus
};