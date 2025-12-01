import { Autocomplete, Box, IconButton, Stack, TextField, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const navigationItems = ["Shop", "On Sale", "New Arrivals", "Brands"];

export const NavHead = () => {
  return (
    <>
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
    </>
  );
};
