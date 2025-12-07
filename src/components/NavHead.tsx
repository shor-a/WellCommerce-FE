"use client"

import { Autocomplete, Box, IconButton, Stack, TextField, Typography, Popover, Button } from "@mui/material"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import CloseIcon from "@mui/icons-material/Close"
import SearchIcon from "@mui/icons-material/Search"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"
import AccountCircleIcon from "@mui/icons-material/AccountCircle"
import AddIcon from "@mui/icons-material/Add"
import RemoveIcon from "@mui/icons-material/Remove"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { collectionsProduct, categories } from "../constants/ConstData"
import { useCart } from "../hooks/useCart"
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

const navigationItems = ["Shop", "New Arrivals", "On Sale", "Brands"]

export const NavHead = () => {
  const [searchInput, setSearchInput] = useState("")
  const [cartAnchor, setCartAnchor] = useState<HTMLElement | null>(null)
  const [shopAnchor, setShopAnchor] = useState<HTMLElement | null>(null)
  const { cart, updateQuantity } = useCart()
  const router = useRouter()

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
          <Typography sx={brandSx}>WELL.COMMERCE</Typography>
        </Link>

        <Stack direction="row" spacing={3} alignItems="center">
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ ...shopMenuSx, cursor: "pointer" }} onClick={(e) => setShopAnchor(e.currentTarget)}>
            <Typography sx={navItemSx}>Shop</Typography>
            <KeyboardArrowDownIcon sx={{ width: "16px", height: "16px" }} />
          </Stack>
          <Popover
            disableScrollLock
            open={Boolean(shopAnchor)}
            anchorEl={shopAnchor}
            onClose={() => setShopAnchor(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
            slotProps={{ paper: { sx: { mt: 1, p: 1, minWidth: 150 } } }}>
            {categories.map((category) => (
              <Typography
                key={category}
                sx={{ p: 1, cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}
                onClick={() => { setShopAnchor(null); router.push("/category"); }}>
                {category}
              </Typography>
            ))}
          </Popover>
          {navigationItems.slice(1).map((item) => {
            const sectionId = item.toLowerCase().replace(/ /g, "-")
            return (
              <Typography
                key={item}
                sx={{ ...navItemSx, cursor: "pointer" }}
                onClick={() => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })}>
                {item}
              </Typography>
            )
          })}
        </Stack>

        <Autocomplete
          options={filteredProducts}
          getOptionLabel={(option) => option.name}
          inputValue={searchInput}
          onInputChange={(_, newValue) => setSearchInput(newValue)}
          onChange={(_, value) => value && router.push(`/product/${value.id}`)}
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
          <Box>
            <IconButton sx={iconButtonSx} onClick={(e) => setCartAnchor(e.currentTarget)}>
              <ShoppingCartIcon sx={{ width: "24px", height: "24px" }} />
            </IconButton>
            <Popover
              disableScrollLock
              open={Boolean(cartAnchor)}
              anchorEl={cartAnchor}
              onClose={() => setCartAnchor(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              slotProps={{
                paper: {
                  sx: { mt: 1, p: 2, minWidth: 300 },
                },
              }}
              disableRestoreFocus>
              <Typography sx={{ fontWeight: 600, mb: 2 }}>Cart Items</Typography>
              {cart.map((item) => {
                const product = collectionsProduct.find((p) => p.id === item.id)
                return (
                  <Stack key={item.id} direction="row" spacing={2} sx={{ mb: 2, alignItems: "center" }}>
                    <img
                      src={product?.image}
                      alt={product?.name}
                      style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4 }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontSize: 14, fontWeight: 500 }}>{product?.name}</Typography>
                      {Object.entries(
                        item.variants.reduce((acc, v) => {
                          const key = `${v.size}-${v.color}`
                          acc[key] = acc[key] ? acc[key] + 1 : 1
                          return acc
                        }, {} as Record<string, number>)
                      ).map(([key, count]) => {
                        const [size, color] = key.split("-")
                        return (
                          <Typography key={key} sx={{ fontSize: 12, color: "#666" }}>
                            Size: {size} | Color: {color} {count > 1 ? `(x${count})` : ""}
                          </Typography>
                        )
                      })}
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.id, -1, (product?.price || 0) * -1)}
                          sx={{ width: 20, height: 20, border: "1px solid #ddd" }}>
                          <RemoveIcon sx={{ fontSize: 14 }} />
                        </IconButton>
                        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{item.quantity}</Typography>
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.id, 1, product?.price || 0)}
                          sx={{ width: 20, height: 20, border: "1px solid #ddd" }}>
                          <AddIcon sx={{ fontSize: 14 }} />
                        </IconButton>
                        <Typography sx={{ fontSize: 14, fontWeight: 600, ml: 1 }}>${item.totalPrice}</Typography>
                      </Stack>
                    </Box>
                  </Stack>
                )
              })}
              <Box sx={{ borderTop: "1px solid #ddd", pt: 2, mt: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography sx={{ fontWeight: 600 }}>Total:</Typography>
                  <Typography sx={{ fontWeight: 600 }}>${cart.reduce((sum, item) => sum + item.totalPrice, 0)}</Typography>
                </Stack>
                <Link href="/cart" style={{ textDecoration: "none" }}>
                  <Button fullWidth variant="contained" sx={{ bgcolor: "#000", "&:hover": { bgcolor: "#333" } }}>
                    Checkout
                  </Button>
                </Link>
              </Box>
            </Popover>
          </Box>
          <IconButton sx={iconButtonSx}>
            <AccountCircleIcon sx={{ width: "24px", height: "24px" }} />
          </IconButton>
        </Stack>
      </Stack>
    </>
  )
}
