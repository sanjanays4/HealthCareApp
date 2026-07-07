import React, { useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  InputAdornment,
  Divider,
  Rating,
  Chip,
  Avatar
} from "@mui/material";

import {
  Feedback as FeedbackIcon,
  Star,
  Send
} from "@mui/icons-material";

import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function Feedback() {

  // ✅ get appointmentId instead of doctorId
  const { appointmentId } = useParams();

  const navigate = useNavigate();

  const [feedback, setFeedback] = useState({
    rating: 0,
    message: ""
  });

  const handlechange = (e) => {
    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value
    });
  };

  const handleRating = (event, newValue) => {
    setFeedback({ ...feedback, rating: newValue });
  };

  const handleSubmit = () => {
  const token = localStorage.getItem("UserToken");

  if (!feedback.rating) {
    alert("Please select a rating");
    return;
  }

  axios.post(
    `http://localhost:7000/feedback/createfeedback/${appointmentId}`,
    feedback,
    {
      headers: {
        "auth-token": token
      }
    }
  )
  .then(() => {
    console.log("Appointment ID:", appointmentId);
    alert("Thank you for your feedback!");
    navigate("/TrackStatus");
    setFeedback({ rating: 0, message: "" });
  })
  .catch((err) => {
    console.log(err);

    alert(
      err.response?.data?.message || 
      "Feedback already submitted or server error"
    );
  });
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #e6fbff 0%, #f0fff4 50%, #f7fcff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3
      }}
    >

      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "650px",
          borderRadius: "28px",
          p: 4,
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.75)",
          border: "1px solid rgba(255,255,255,0.4)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)"
        }}
      >

        {/* HEADER */}
        <Box textAlign="center" mb={3}>
          <Avatar
            sx={{
              mx: "auto",
              mb: 1.5,
              width: 60,
              height: 60,
              background: "linear-gradient(135deg,#13a0aa,#0f8b94)"
            }}
          >
            <FeedbackIcon />
          </Avatar>

          <Typography
            variant="h4"
            sx={{ fontWeight: 800, color: "#13313c" }}
          >
            Share Your Experience
          </Typography>

          <Typography sx={{ color: "#6b7280", mt: 0.5 }}>
            Your feedback helps us improve healthcare services
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* RATING */}
        <Box sx={{ mb: 3 }}>
          <Typography sx={{ fontWeight: 600, mb: 1 }}>
            Rate your experience
          </Typography>

          <Rating
            value={feedback.rating}
            onChange={handleRating}
            size="large"
            sx={{ color: "#13a0aa" }}
          />

          {feedback.rating > 0 && (
            <Chip
              icon={<Star />}
              label={`${feedback.rating} Star Rating`}
              sx={{
                mt: 1,
                background: "#e6fbff",
                color: "#13a0aa",
                fontWeight: 600
              }}
            />
          )}
        </Box>

        {/* MESSAGE */}
        <TextField
          fullWidth
          name="message"
          label="Write your feedback"
          multiline
          rows={4}
          value={feedback.message}
          onChange={handlechange}
          sx={inputStyle}
        />

        {/* SUBMIT BUTTON */}
        <Button
          fullWidth
          variant="contained"
          endIcon={<Send />}
          onClick={handleSubmit}
          sx={{
            mt: 2,
            py: 1.6,
            borderRadius: "16px",
            fontWeight: 700,
            textTransform: "none",
            background:
              "linear-gradient(135deg, #13a0aa 0%, #0d7f88 100%)",
            boxShadow:
              "0 10px 25px rgba(19,160,170,0.3)",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow:
                "0 18px 40px rgba(19,160,170,0.4)"
            }
          }}
        >
          Submit Feedback
        </Button>

      </Paper>
    </Box>
  );
}

/* INPUT STYLE */
const inputStyle = {
  mb: 2,
  "& .MuiOutlinedInput-root": {
    borderRadius: "14px",
    background: "rgba(255,255,255,0.85)",
    "& fieldset": {
      borderColor: "rgba(19,160,170,0.2)"
    },
    "&:hover fieldset": {
      borderColor: "#13a0aa"
    },
    "&.Mui-focused fieldset": {
      borderColor: "#13a0aa",
      borderWidth: "1.5px"
    }
  }
};