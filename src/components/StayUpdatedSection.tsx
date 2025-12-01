import EmailIcon from "@mui/icons-material/Email";
import CheckCircle from "@mui/icons-material/CheckCircle";
import Star from "@mui/icons-material/Star";
import { Box, Button, Stack, Typography } from "@mui/material";
import React from "react";

export const StayUpdatedSection = (): JSX.Element => {
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Box
        sx={{
          backgroundColor: "#efefef",
          paddingTop: "90px",
          paddingBottom: "40px",
          position: "relative",
        }}>
        <Box
          sx={{
            maxWidth: "1240px",
            margin: "0 auto",
            paddingX: "20px",
            position: "relative",
            top: "-90px",
          }}>
          <Box
            sx={{
              backgroundColor: "black",
              borderRadius: "20px",
              padding: "36px 64px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "32px",
            }}>
            <Typography
              sx={{
                fontFamily: "'Integral CF-Bold', Helvetica",
                fontWeight: 700,
                color: "white",
                fontSize: "40px",
                lineHeight: "45px",
                letterSpacing: "0px",
                maxWidth: "551px",
              }}>
              STAY UPTO DATE ABOUT OUR LATEST OFFERS
            </Typography>

            <Stack spacing={1.75}>
              <Box
                sx={{
                  backgroundColor: "white",
                  borderRadius: "62px",
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  width: "349px",
                }}>
                <EmailIcon sx={{ color: "rgba(0, 0, 0, 0.4)", fontSize: "24px" }} />
                <Typography
                  sx={{
                    fontFamily: "'Satoshi-Regular', Helvetica",
                    fontWeight: 400,
                    color: "rgba(0, 0, 0, 0.4)",
                    fontSize: "16px",
                    lineHeight: "normal",
                    letterSpacing: "0px",
                  }}>
                  Enter your email address
                </Typography>
              </Box>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  borderRadius: "62px",
                  padding: "12px 16px",
                  width: "349px",
                  fontFamily: "'Satoshi-Medium', Helvetica",
                  fontWeight: 500,
                  fontSize: "16px",
                  lineHeight: "normal",
                  letterSpacing: "0px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                  },
                }}>
                Subscribe to Newsletter
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
