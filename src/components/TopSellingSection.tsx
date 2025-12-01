import CheckCircle from "@mui/icons-material/CheckCircle";
import Star from "@mui/icons-material/Star";
import { Box, Stack, Typography } from "@mui/material";
import React from "react";

export const TopSellingSection = (): JSX.Element => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <Box
      sx={{
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        padding: "28px 32px",
        overflow: "hidden",
      }}>
      <Stack spacing="15px">
        <Stack direction="row" spacing="6.49px">
          {stars.map((star) => (
            <Star
              key={star}
              sx={{
                width: "22.58px",
                height: "22.58px",
                color: "#FFC633",
              }}
            />
          ))}
        </Stack>

        <Stack spacing="12px">
          <Stack direction="row" spacing="4px" alignItems="center">
            <Typography
              sx={{
                fontFamily: "'Satoshi-Bold', Helvetica",
                fontWeight: 700,
                fontSize: "20px",
                lineHeight: "22px",
                color: "#000000",
              }}>
              Sarah M.
            </Typography>
            <CheckCircle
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
            "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every
            piece I've bought has exceeded my expectations."
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};

export default TopSellingSection;
