import { Box, Button, Divider, Stack, Typography } from "@mui/material";

import React from "react";

const statistics = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

const rectangle2 = "/assets/homepage/rectangle2.png";
const vector1 = "/assets/homepage/vector1.png";
const vector2 = "/assets/homepage/vector2.png";
const vector3 = "/assets/homepage/vector3.png";
const vector4 = "/assets/homepage/vector4.png";
const vector5 = "/assets/homepage/vector5.png";

const brandLogos = [
  { name: "VERSACE", image: vector1 },
  { name: "ZARA", image: vector2 },
  { name: "GUCCI", image: vector3 },
  { name: "PRADA", image: vector4 },
  { name: "Calvin Klein", image: vector5 },
];

export const Hero = () => {
  return (
    <>
      <Box
        sx={{
          width: "100%",
          height: "663px",
          position: "relative",
          backgroundImage: `url(${rectangle2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <Box sx={{ position: "absolute", top: "103px", right: "104px", width: "104px", height: "104px" }}>
          <img src={vector1} alt="Decoration" style={{ width: "100%", height: "100%" }} />
        </Box>

        <Box sx={{ position: "absolute", top: "296px", left: "750px", width: "56px", height: "56px" }}>
          <img src={vector2} alt="Decoration" style={{ width: "100%", height: "100%" }} />
        </Box>

        <Stack
          spacing={4}
          sx={{
            position: "absolute",
            top: "103px",
            left: "100px",
            width: "577px",
          }}>
          <Typography
            sx={{
              fontFamily: "'Integral CF-Bold', Helvetica",
              fontWeight: 700,
              fontSize: "64px",
              lineHeight: "64px",
              color: "#000000",
            }}>
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Satoshi-Regular', Helvetica",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "22px",
              color: "#00000099",
              width: "545px",
            }}>
            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to
            your sense of style.
          </Typography>

          <Button
            variant="contained"
            sx={{
              width: "210px",
              height: "52px",
              backgroundColor: "#000000",
              borderRadius: "62px",
              padding: "16px 54px",
              fontFamily: "'Satoshi-Medium', Helvetica",
              fontWeight: 500,
              fontSize: "16px",
              color: "#ffffff",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#000000",
              },
            }}>
            Shop Now
          </Button>

          <Stack direction="row" spacing={4} alignItems="flex-start">
            {statistics.map((stat, index) => (
              <React.Fragment key={index}>
                <Stack spacing={0.5}>
                  <Typography
                    sx={{
                      fontFamily: "'Satoshi-Bold', Helvetica",
                      fontWeight: 700,
                      fontSize: "40px",
                      lineHeight: "normal",
                      color: "#000000",
                    }}>
                    {stat.value}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Satoshi-Regular', Helvetica",
                      fontWeight: 400,
                      fontSize: "16px",
                      lineHeight: "22px",
                      color: "#00000099",
                      whiteSpace: "nowrap",
                    }}>
                    {stat.label}
                  </Typography>
                </Stack>
                {index < statistics.length - 1 && <Divider orientation="vertical" flexItem sx={{ borderColor: "#0000001a" }} />}
              </React.Fragment>
            ))}
          </Stack>
        </Stack>
      </Box>

      <Box
        sx={{
          width: "100%",
          height: "122px",
          backgroundColor: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <Stack direction="row" spacing={10} alignItems="center" justifyContent="center" sx={{ width: "1240px" }}>
          {brandLogos.map((brand, index) => (
            <Box key={index} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={brand.image} alt={brand.name} style={{ maxHeight: "38px", objectFit: "contain" }} />
            </Box>
          ))}
        </Stack>
      </Box>
    </>
  );
};
