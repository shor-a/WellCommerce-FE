import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { Box, Button, InputAdornment, Stack, TextField } from "@mui/material";
import React from "react";

export const StayUpdatedSection = (): JSX.Element => {
  return (
    <Box
      sx={{
        display: "flex",
        width: "1240px",
        alignItems: "center",
        justifyContent: "space-between",
        px: 8,
        py: 4.5,
        bgcolor: "background.paper",
        borderRadius: "20px",
        overflow: "hidden",
      }}>
      <Box
        component="p"
        sx={{
          width: "551px",
          height: "94px",
          fontFamily: "'Integral CF-Bold', Helvetica",
          fontWeight: 700,
          color: "text.primary",
          fontSize: "40px",
          letterSpacing: "0",
          lineHeight: "45px",
          m: 0,
        }}>
        STAY UPTO DATE ABOUT OUR LATEST OFFERS
      </Box>

      <Stack spacing={1.75}>
        <TextField
          placeholder="Enter your email address"
          variant="outlined"
          sx={{
            width: "349px",
            "& .MuiOutlinedInput-root": {
              bgcolor: "secondary.main",
              borderRadius: "62px",
              "& fieldset": {
                border: "none",
              },
              "& input": {
                fontFamily: "'Satoshi-Regular', Helvetica",
                fontWeight: 400,
                color: "rgba(0, 0, 0, 0.4)",
                fontSize: "16px",
                letterSpacing: "0",
                lineHeight: "normal",
                padding: "12px 16px 12px 0",
              },
              "& input::placeholder": {
                color: "rgba(0, 0, 0, 0.4)",
                opacity: 1,
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailOutlinedIcon sx={{ color: "rgba(0, 0, 0, 0.4)", fontSize: "24px" }} />
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="contained"
          sx={{
            width: "349px",
            bgcolor: "secondary.main",
            color: "text.secondary",
            borderRadius: "62px",
            padding: "12px 16px",
            fontFamily: "'Satoshi-Medium', Helvetica",
            fontWeight: 500,
            fontSize: "16px",
            letterSpacing: "0",
            lineHeight: "normal",
            textTransform: "none",
            "&:hover": {
              bgcolor: "secondary.main",
            },
          }}>
          Subscribe to Newsletter
        </Button>
      </Stack>
    </Box>
  );
};
