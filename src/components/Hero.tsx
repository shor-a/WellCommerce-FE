import { Autocomplete, Box, Button, Divider, IconButton, Stack, TextField, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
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

const navigationItems = ["Shop", "On Sale", "New Arrivals", "Brands"];

export const Hero = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",
        width: "100%",
        minWidth: "1440px",
        overflow: "hidden",
      }}>
      <Box
        sx={{
          width: "100%",
          height: "38px",
          backgroundColor: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}>
        <Typography
          sx={{
            fontFamily: "'Satoshi-Regular', Helvetica",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "normal",
            color: "#ffffff",
          }}>
          Sign up and get 20% off to your first order.{" "}
          <span
            style={{
              fontFamily: "'Satoshi-Medium', Helvetica",
              fontWeight: 500,
              textDecoration: "underline",
              cursor: "pointer",
            }}>
            Sign Up Now
          </span>
        </Typography>
        <IconButton
          sx={{
            position: "absolute",
            right: "100px",
            color: "#ffffff",
            width: "20px",
            height: "20px",
          }}>
          <CloseIcon sx={{ width: "13.13px", height: "13.13px" }} />
        </IconButton>
      </Box>

      <Stack
        direction="row"
        spacing={5}
        alignItems="center"
        sx={{
          width: "1240px",
          margin: "0 auto",
          paddingTop: "24px",
          paddingBottom: "24px",
        }}>
        <Typography
          sx={{
            fontFamily: "'Integral CF-Bold', Helvetica",
            fontWeight: 700,
            fontSize: "32px",
            lineHeight: "normal",
            color: "#000000",
            cursor: "pointer",
          }}>
          SHOP.CO
        </Typography>

        <Stack direction="row" spacing={3} alignItems="center">
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ cursor: "pointer" }}>
            <Typography
              sx={{
                fontFamily: "'Satoshi-Regular', Helvetica",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "normal",
                color: "#000000",
              }}>
              Shop
            </Typography>
            <KeyboardArrowDownIcon sx={{ width: "16px", height: "16px" }} />
          </Stack>
          {navigationItems.slice(1).map((item) => (
            <Typography
              key={item}
              sx={{
                fontFamily: "'Satoshi-Regular', Helvetica",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "normal",
                color: "#000000",
                cursor: "pointer",
              }}>
              {item}
            </Typography>
          ))}
        </Stack>

        <Autocomplete
          options={[]}
          sx={{
            flexGrow: 1,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#efefef",
              borderRadius: "62px",
              paddingLeft: "16px",
              paddingRight: "16px",
              "& fieldset": {
                border: "none",
              },
            },
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Search for products..."
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <SearchIcon
                    sx={{
                      width: "24px",
                      height: "24px",
                      marginRight: "12px",
                    }}
                  />
                ),
              }}
              sx={{
                "& .MuiInputBase-input::placeholder": {
                  fontFamily: "'Satoshi-Regular', Helvetica",
                  fontWeight: 400,
                  fontSize: "16px",
                  color: "#00000066",
                  opacity: 1,
                },
              }}
            />
          )}
        />

        <Stack direction="row" spacing={1.75} alignItems="center">
          <IconButton sx={{ padding: 0 }}>
            <SearchIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
          <IconButton sx={{ padding: 0 }}>
            <ShoppingCartIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
          <IconButton sx={{ padding: 0 }}>
            <AccountCircleIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
        </Stack>
      </Stack>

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
    </Box>
  );
};
