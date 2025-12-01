import CheckCircle from "@mui/icons-material/CheckCircle";
import Star from "@mui/icons-material/Star";
import { Box, Stack, Typography } from "@mui/material";
import React from "react";

export const FooterSection = (): JSX.Element => {
  const stars = Array(5).fill(null);

  return (
    <Box
      sx={{
        padding: "28px 32px",
        borderRadius: "20px",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
      }}>
      <Stack spacing="15px">
        <Stack direction="row" spacing="6.49px">
          {stars.map((_, index) => (
            <Star
              key={index}
              sx={{
                width: "21.47px",
                height: "20.42px",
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
              James L.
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
            "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The
            selection of clothes is not only diverse but also on-point with the latest trends."
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};
