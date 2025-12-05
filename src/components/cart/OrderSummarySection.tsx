"use client"

import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined"
import { Box, Button, Divider, InputAdornment, Stack, TextField, Typography } from "@mui/material"
import React, { useMemo } from "react"
import { useRouter } from "next/navigation"
import { Cart } from "@/constants/ConstData"

export const OrderSummarySection = ({ cartItems }: { cartItems: Cart[] }) => {
  const router = useRouter()

  // useMemo(): subtotal should only be recalculated when cartItems changes
  // array.reduce() only combine values in multiple arrays into one single value incrementally
  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.totalPrice, 0), [cartItems])
  const discount = Math.round(subtotal * 0.2)
  const deliveryFee = 15
  const total = subtotal - discount + deliveryFee

  const summaryItems = [
    { label: "Subtotal", value: `$${subtotal}`, color: "text.primary" },
    { label: "Discount (-20%)", value: `-$${discount}`, color: "#ff3333" },
    { label: "Delivery Fee", value: `$${deliveryFee}`, color: "text.primary" },
  ]

  return (
    <Box
      sx={{
        width: "118%",
        maxWidth: 600,
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        padding: "20px 24px",
      }}>
      <Stack spacing={3}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            fontSize: "24px",
            color: "text.primary",
          }}>
          Order Summary
        </Typography>

        <Stack spacing={2.5}>
          {summaryItems.map((item, index) => (
            <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  color: index === 0 || index === 1 || index === 2 ? "rgba(0, 0, 0, 0.6)" : "text.primary",
                }}>
                {item.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: item.color,
                  textAlign: "right",
                }}>
                {item.value}
              </Typography>
            </Stack>
          ))}

          <Divider sx={{ borderColor: "rgba(0, 0, 0, 0.1)" }} />

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography
              sx={{
                fontSize: "20px",
                color: "text.primary",
              }}>
              Total
            </Typography>
            <Typography
              sx={{
                fontSize: "24px",
                fontWeight: 700,
                color: "text.primary",
                textAlign: "right",
              }}>
              ${total}
            </Typography>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <TextField
            placeholder="Add promo code"
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocalOfferOutlinedIcon sx={{ color: "rgba(0, 0, 0, 0.4)" }} />
                </InputAdornment>
              ),
              sx: {
                backgroundColor: "#efefef",
                borderRadius: "62px",
                "& fieldset": {
                  border: "none",
                },
                "& input": {
                  padding: "12px 16px 12px 0",
                  fontSize: "16px",
                  color: "rgba(0, 0, 0, 0.4)",
                },
                paddingLeft: "16px",
              },
            }}
          />
          <Button
            variant="contained"
            sx={{
              backgroundColor: "black",
              color: "white",
              borderRadius: "62px",
              padding: "12px 16px",
              minWidth: "119px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 500,
              "&:hover": {
                backgroundColor: "#333",
              },
            }}>
            Apply
          </Button>
        </Stack>

        <Button
          variant="contained"
          fullWidth
          endIcon={<ArrowForwardIcon />}
          onClick={() => router.push("/")}
          sx={{
            backgroundColor: "black",
            color: "white",
            borderRadius: "62px",
            padding: "16px 54px",
            height: "60px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 500,
            "&:hover": {
              backgroundColor: "#333",
            },
          }}>
          Go to Checkout
        </Button>
      </Stack>
    </Box>
  )
}

export default OrderSummarySection
