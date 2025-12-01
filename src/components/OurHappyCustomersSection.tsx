import { CheckCircle, Star } from "@mui/icons-material";
import { Box, Grid, Rating, Stack, Typography } from "@mui/material";
import React from "react";

export const OurHappyCustomersSection = (): JSX.Element => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <Box
      sx={{
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        padding: "28px 32px",
        position: "relative",
      }}>
      <Stack spacing={2}>
        <Stack direction="row" spacing={0.8}>
          {stars.map((star) => (
            <Star
              key={star}
              sx={{
                color: "#FFC633",
                fontSize: "22.58px",
              }}
            />
          ))}
        </Stack>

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
              Mooen
            </Typography>
            <CheckCircle
              sx={{
                color: "#01AB31",
                fontSize: "24px",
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
      <Stack spacing={2}>
        <Stack direction="row" spacing={0.8}>
          {stars.map((star) => (
            <Star
              key={star}
              sx={{
                color: "#FFC633",
                fontSize: "22.58px",
              }}
            />
          ))}
        </Stack>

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
              Mooen
            </Typography>
            <CheckCircle
              sx={{
                color: "#01AB31",
                fontSize: "24px",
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
      <Stack spacing={2}>
        <Stack direction="row" spacing={0.8}>
          {stars.map((star) => (
            <Star
              key={star}
              sx={{
                color: "#FFC633",
                fontSize: "22.58px",
              }}
            />
          ))}
        </Stack>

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
              Mooen
            </Typography>
            <CheckCircle
              sx={{
                color: "#01AB31",
                fontSize: "24px",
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
      <Stack spacing={2}>
        <Stack direction="row" spacing={0.8}>
          {stars.map((star) => (
            <Star
              key={star}
              sx={{
                color: "#FFC633",
                fontSize: "22.58px",
              }}
            />
          ))}
        </Stack>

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
              Mooen
            </Typography>
            <CheckCircle
              sx={{
                color: "#01AB31",
                fontSize: "24px",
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
