import VerifiedIcon from "@mui/icons-material/Verified";
import { Box, Rating, Stack, Typography } from "@mui/material";
import React from "react";

export const NewArrivalsSection = (): JSX.Element => {
  return (
    <Box
      sx={{
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        padding: "28px 32px",
        width: "100%",
      }}>
      <Stack spacing={2}>
        <Rating
          value={5}
          readOnly
          sx={{
            "& .MuiRating-iconFilled": {
              color: "#FFC633",
            },
            "& .MuiRating-icon": {
              fontSize: "21.47px",
            },
          }}
        />

        <Stack spacing={1.5}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Typography
              sx={{
                fontFamily: "'Satoshi-Bold', Helvetica",
                fontWeight: 700,
                fontSize: "20px",
                lineHeight: "22px",
                color: "#000000",
              }}>
              Alex K.
            </Typography>
            <VerifiedIcon
              sx={{
                width: "24px",
                height: "24px",
                color: "#01AB31",
              }}
            />
          </Stack>

          <Typography
            sx={{
              fontFamily: "'Satoshi-Regular', Helvetica",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "22px",
              color: "rgba(0, 0, 0, 0.6)",
            }}>
            "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options
            they offer is truly remarkable, catering to a variety of tastes and occasions."
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};
