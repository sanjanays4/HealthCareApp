const Feedback = require("../Model/feedback_model");
const Appointment = require("../Model/appointment_model");

const createfeedback = async (req, res) => {
  try {
    const { rating, message } = req.body;
    const { appointmentId } = req.params;

    // ✅ Check appointment exists
    const appointment = await Appointment.findById(appointmentId)
      .populate("doctorId", "name specialization")
      .populate("patientId", "name email");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // ✅ Prevent duplicate feedback
    const already = await Feedback.findOne({ appointmentId });
    if (already) {
      return res.status(400).json({
        message: "Feedback already submitted for this appointment"
      });
    }

    // ✅ Create feedback
    const feedback = new Feedback({
      appointmentId,
      rating,
      message
    });

    await feedback.save();

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback,
      doctor: appointment.doctorId,
      patient: appointment.patientId
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getfeedback = async (req, res) => {
  try {
    const allfeedback = await Feedback.find()
      .populate({
        path: "appointmentId",
        populate: [
          { path: "doctorId", select: "name specialization" },
          { path: "patientId", select: "name email" }
        ]
      });

    res.status(200).json({
      message: "Feedback fetched",
      allfeedback
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getfeedbackbyid = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findById(id)
      .populate({
        path: "appointmentId",
        populate: [
          { path: "doctorId", select: "name specialization" },
          { path: "patientId", select: "name email" }
        ]
      });

    res.status(200).json({
      message: "Feedback fetched",
      feedback
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getFeedbackByPatient = async (req, res) => {
  try {
    const pid= req.userid
    const feedback = await Payment.find({
      patientId: pid
    }).populate("appointmentId");

    res.json(feedback);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletefeedback = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Feedback.findByIdAndDelete(id);

    res.status(200).json({
      message: "Feedback deleted",
      deleted
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};
const checkFeedbackExists = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const feedback = await Feedback.findOne({ appointmentId });

    res.json({
      exists: !!feedback,
      feedback
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createfeedback, getfeedback, getfeedbackbyid, deletefeedback ,checkFeedbackExists};