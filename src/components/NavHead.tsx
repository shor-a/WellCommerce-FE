import { Autocomplete, Box, IconButton, Stack, TextField, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import {
  topBarSx,
  topBarTextSx,
  topBarCloseBtnSx,
  mainNavContainerSx,
  brandSx,
  navItemSx,
  shopMenuSx,
  autocompleteSx,
  searchIconSx,
  iconButtonSx,
} from "../styles/NavHead.styles";

const navigationItems = ["Shop", "On Sale", "New Arrivals", "Brands"];

export const NavHead = () => {
  return (
    <>
      <Box sx={topBarSx}>
        <Typography sx={topBarTextSx}>
          Sign up and get 20% off to your first order.{" "}
          <span style={{ fontFamily: "'Satoshi-Medium', Helvetica", fontWeight: 500, textDecoration: "underline", cursor: "pointer" }}>
            Sign Up Now
          </span>
        </Typography>
        <IconButton sx={topBarCloseBtnSx}>
          <CloseIcon sx={{ width: "13.13px", height: "13.13px" }} />
        </IconButton>
      </Box>

      <Stack direction="row" spacing={5} alignItems="center" sx={mainNavContainerSx}>
        <Typography sx={brandSx}>SHOP.CO</Typography>

        <Stack direction="row" spacing={3} alignItems="center">
          <Stack direction="row" spacing={0.5} alignItems="center" sx={shopMenuSx}>
            <Typography sx={navItemSx}>Shop</Typography>
            <KeyboardArrowDownIcon sx={{ width: "16px", height: "16px" }} />
          </Stack>
          {navigationItems.slice(1).map((item) => (
            <Typography key={item} sx={navItemSx}>
              {item}
            </Typography>
          ))}
        </Stack>

        <Autocomplete
          options={[]}
          sx={autocompleteSx}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Search for products..."
              InputProps={{
                ...params.InputProps,
                startAdornment: <SearchIcon sx={searchIconSx} />,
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
          <IconButton sx={iconButtonSx}>
            <SearchIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
          <IconButton sx={iconButtonSx}>
            <ShoppingCartIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
          <IconButton sx={iconButtonSx}>
            <AccountCircleIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
        </Stack>
      </Stack>
    </>
  );
};
