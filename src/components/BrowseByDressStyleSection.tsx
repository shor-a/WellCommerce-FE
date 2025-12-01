import { Box, Typography } from "@mui/material";
import React from "react";

const image15 = "/assets/homepage/image15.png";
const image16 = "/assets/homepage/image16.png";
const image17 = "/assets/homepage/image17.png";
const image18 = "/assets/homepage/image18.png";

export const BrowseByDressStyleSection = () => {
  return (
    <Box
      sx={{
        width: "1239px",
        height: "866px",
        backgroundColor: "#efefef",
        borderRadius: "40px",
        margin: "0 auto",
        overflow: "hidden",
        position: "relative",
      }}>
      <Typography
        sx={{
          position: "absolute",
          top: "70px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "'Integral CF', Helvetica, Arial, sans-serif",
          fontWeight: 700,
          fontSize: "48px",
          color: "#000000",
          textAlign: "center",
          letterSpacing: "0",
          lineHeight: "normal",
          textTransform: "uppercase",
        }}>
        BROWSE BY dress STYLE
      </Typography>

      <Box
        sx={{
          position: "absolute",
          top: "192px",
          left: "64px",
          width: "407px",
          height: "289px",
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          overflow: "hidden",
        }}>
        <Box
          component="img"
          src={image15}
          alt="Casual"
          sx={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "407px",
            height: "289px",
            objectFit: "cover",
          }}
        />
        <Typography
          sx={{
            position: "absolute",
            top: "25px",
            left: "36px",
            fontFamily: "'Satoshi', Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "36px",
            color: "#000000",
            letterSpacing: "0",
            lineHeight: "normal",
          }}>
          Casual
        </Typography>
      </Box>

      <Box
        sx={{
          position: "absolute",
          top: "192px",
          left: "491px",
          width: "684px",
          height: "289px",
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          overflow: "hidden",
        }}>
        <Box
          component="img"
          src={image16}
          alt="Formal"
          sx={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "684px",
            height: "289px",
            objectFit: "cover",
          }}
        />
        <Typography
          sx={{
            position: "absolute",
            top: "25px",
            left: "36px",
            fontFamily: "'Satoshi', Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "36px",
            color: "#000000",
            letterSpacing: "0",
            lineHeight: "normal",
          }}>
          Formal
        </Typography>
      </Box>

      <Box
        sx={{
          position: "absolute",
          top: "501px",
          left: "64px",
          width: "684px",
          height: "289px",
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          overflow: "hidden",
        }}>
        <Box
          component="img"
          src={image17}
          alt="Party"
          sx={{
            position: "absolute",
            left: "42px",
            top: 0,
            width: "642px",
            height: "289px",
            objectFit: "cover",
          }}
        />
        <Typography
          sx={{
            position: "absolute",
            top: "25px",
            left: "36px",
            fontFamily: "'Satoshi', Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "36px",
            color: "#000000",
            letterSpacing: "0",
            lineHeight: "normal",
          }}>
          Party
        </Typography>
      </Box>

      <Box
        sx={{
          position: "absolute",
          top: "501px",
          left: "768px",
          width: "407px",
          height: "289px",
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          overflow: "hidden",
        }}>
        <Box
          component="img"
          src={image18}
          alt="Gym"
          sx={{
            position: "absolute",
            left: "53px",
            top: 0,
            width: "354px",
            height: "289px",
            objectFit: "cover",
          }}
        />
        <Typography
          sx={{
            position: "absolute",
            top: "25px",
            left: "36px",
            fontFamily: "'Satoshi', Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "36px",
            color: "#000000",
            letterSpacing: "0",
            lineHeight: "normal",
          }}>
          Gym
        </Typography>
      </Box>
    </Box>
  );
};
