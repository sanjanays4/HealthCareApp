import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQ() {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqs = [
    {
      q: "How do I book an appointment?",
      a: "Go to Doctors page or Home page, select a doctor or speciality, then click Book Appointment."
    },
    {
      q: "Can I cancel my appointment?",
      a: "Yes, you can cancel appointments from your dashboard under the Appointments section."
    },
    {
      q: "How do I update my profile?",
      a: "Go to your Profile page and click Edit Profile button to update your details."
    },
    {
      q: "Do I need to pay before consultation?",
      a: "Some doctors require pre-payment while others allow payment after consultation."
    },
    {
      q: "How do I get my medical reports?",
      a: "Reports will be available in the Reports section once uploaded by the doctor."
    }
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f4f7fb",
        opacity: 0,
        animation: "fadeIn 0.6s ease forwards"
      }}
    >

      {/* HEADER */}
      <Box
        sx={{
          background: "linear-gradient(135deg,#0f8b94,#13a0aa)",
          color: "#fff",
          py: 8,
          textAlign: "center",
          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          transform: "translateY(-20px)",
          animation: "slideDown 0.6s ease forwards"
        }}
      >
        <Typography variant="h3" fontWeight={800}>
          Frequently Asked Questions
        </Typography>
        <Typography variant="h6" mt={2} sx={{ opacity: 0.9 }}>
          Everything you need to know about your healthcare
        </Typography>
      </Box>

      {/* CONTENT */}
      <Container maxWidth="md" sx={{ py: 6 }}>

        <Card
          sx={{
            p: 4,
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
          }}
        >

          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ mb: 3, color: "#0f8b94" }}
          >
            Common Questions
          </Typography>

          {faqs.map((item, i) => (
            <Accordion
              key={i}
              expanded={expanded === i}
              onChange={handleChange(i)}
              sx={{
                boxShadow: "none",
                borderRadius: 2,
                mb: 1,
                border: "1px solid #eaeaea",
                transition: "all 0.25s ease",
                "&:before": { display: "none" },
                "&:hover": {
                  transform: "scale(1.01)",
                  borderColor: "#0f8b94"
                }
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={700}>
                  {item.q}
                </Typography>
              </AccordionSummary>

              <AccordionDetails>
                <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {item.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}

        </Card>
      </Container>

      {/* CSS ANIMATIONS */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </Box>
  );
}