import { Box, Grid, Typography } from "@mui/material";
import React from "react";

const image11 = "/assets/homepage/image7.png";
const image12 = "/assets/homepage/image7.png";
const image13 = "/assets/homepage/image7.png";
const image14 = "/assets/homepage/image7.png";

const dressStyles = [
  { id: 1, title: "Casual", image: image11, gridSize: { xs: 12, sm: 5 } },
  { id: 2, title: "Formal", image: image13, gridSize: { xs: 12, sm: 7 } },
  { id: 3, title: "Party", image: image12, gridSize: { xs: 12, sm: 7 } },
  { id: 4, title: "Gym", image: image14, gridSize: { xs: 12, sm: 5 } },
];

export const OurHappyCustomersSection = (): JSX.Element => {
  return (
    <Box
      sx={{
        bgcolor: "#efefef",
        borderRadius: "40px",
        overflow: "hidden",
        py: "70px",
        px: "64px",
      }}>
      <Typography
        sx={{
          fontFamily: "'Integral CF-Bold', Helvetica",
          fontWeight: 700,
          fontSize: "48px",
          color: "#000000",
          textAlign: "center",
          mb: "70px",
        }}>
        BROWSE BY dress STYLE
      </Typography>

      <Grid container spacing={2.5}>
        {dressStyles.map((style) => (
          <Grid item {...style.gridSize} key={style.id}>
            <Box
              sx={{
                position: "relative",
                bgcolor: "#ffffff",
                borderRadius: "20px",
                overflow: "hidden",
                height: "289px",
              }}>
              <Box
                component="img"
                src={style.image}
                alt={style.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <Typography
                sx={{
                  position: "absolute",
                  top: "25px",
                  left: "36px",
                  fontFamily: "'Satoshi-Bold', Helvetica",
                  fontWeight: 700,
                  fontSize: "36px",
                  color: "#000000",
                }}>
                {style.title}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
