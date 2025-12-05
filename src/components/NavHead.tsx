import { Autocomplete, Box, IconButton, Stack, TextField, Typography } from "@mui/material"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import CloseIcon from "@mui/icons-material/Close"
import SearchIcon from "@mui/icons-material/Search"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"
import AccountCircleIcon from "@mui/icons-material/AccountCircle"
import Link from "next/link"
import { useState } from "react"
import { collectionsProduct } from "../constants/ConstData"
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
  signUpTextStyle,
} from "../styles/NavHead.styles"

const navigationItems = ["Shop", "On Sale", "New Arrivals", "Brands"]

export const NavHead = () => {
  const [searchInput, setSearchInput] = useState("")

  const filteredProducts = collectionsProduct.filter((product) => product.name.toLowerCase().includes(searchInput.toLowerCase()))

  return (
    <>
      <Box sx={topBarSx}>
        <Typography sx={topBarTextSx}>
          Sign up and get 20% off to your first order. <span style={signUpTextStyle}>Sign Up Now</span>
        </Typography>
        <IconButton sx={topBarCloseBtnSx}>
          <CloseIcon sx={{ width: "13.13px", height: "13.13px" }} />
        </IconButton>
      </Box>

      <Stack direction="row" spacing={5} alignItems="center" sx={mainNavContainerSx}>
        <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <Typography sx={brandSx}>SHOP.CO</Typography>
        </Link>

        <Stack direction="row" spacing={3} alignItems="center">
          <Link href="/category" style={{ textDecoration: "none", color: "inherit" }}>
            <Stack direction="row" spacing={0.5} alignItems="center" sx={shopMenuSx}>
              <Typography sx={navItemSx}>Shop</Typography>
              <KeyboardArrowDownIcon sx={{ width: "16px", height: "16px" }} />
            </Stack>
          </Link>
          {navigationItems.slice(1).map((item) => (
            <Typography key={item} sx={navItemSx}>
              {item}
            </Typography>
          ))}
        </Stack>

        <Autocomplete
          options={filteredProducts}
          getOptionLabel={(option) => option.name}
          inputValue={searchInput}
          onInputChange={(_, newValue) => setSearchInput(newValue)}
          sx={autocompleteSx}
          renderOption={(props, option) => {
            const { key, ...rest } = props
            return (
              <Box component="li" key={key} {...rest} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <img src={option.image} alt={option.name} style={{ width: 40, height: 40, objectFit: "cover" }} />
                <Typography>{option.name}</Typography>
              </Box>
            )
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Search for products..."
              InputProps={{
                ...params.InputProps,
                startAdornment: <SearchIcon sx={searchIconSx} />,
              }}
            />
          )}
        />

        <Stack direction="row" spacing={1.75} alignItems="center">
          <Link href="/cart" style={{ textDecoration: "none", color: "inherit" }}>
            <IconButton sx={iconButtonSx}>
              <ShoppingCartIcon sx={{ width: "24px", height: "24px" }} />
            </IconButton>
          </Link>
          <IconButton sx={iconButtonSx}>
            <AccountCircleIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
        </Stack>
      </Stack>
    </>
  )
}
