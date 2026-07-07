const express = require("express");
const {
  createfeedback,
  getfeedback,
  getfeedbackbyid,
  deletefeedback,
  checkFeedbackExists
} = require("../Controller/feedback_controller");

const Auth = require("../Middleware/Auth");

const route = express.Router();

route.post("/createfeedback/:appointmentId", Auth, createfeedback);
route.get("/getfeedback", getfeedback);
route.get("/getfeedbackbyid/:id", getfeedbackbyid);
route.delete("/deletefeedback/:id", deletefeedback);
route.get("/checkFeedbackExists/:appointmentId", checkFeedbackExists);

module.exports = route;