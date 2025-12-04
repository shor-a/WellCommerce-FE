import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined"
import { Box, Button, Divider, InputAdornment, Stack, TextField, Typography } from "@mui/material"

const summaryItems = [
  { label: "Subtotal", value: "$565", color: "text.primary" },
  { label: "Discount (-20%)", value: "-$113", color: "#ff3333" },
  { label: "Delivery Fee", value: "$15", color: "text.primary" },
]

export const OrderSummarySection = () => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 505,
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        p: 3,
      }}>
      <Stack spacing={3}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            fontSize: "24px",
          }}>
          Order Summary
        </Typography>

        <Stack spacing={2.5}>
          {summaryItems.map((item, index) => (
            <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  color: "rgba(0, 0, 0, 0.6)",
                }}>
                {item.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: item.color,
                }}>
                {item.value}
              </Typography>
            </Stack>
          ))}

          <Divider />

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography
              sx={{
                fontSize: "20px",
              }}>
              Total
            </Typography>
            <Typography
              sx={{
                fontSize: "24px",
                fontWeight: 700,
              }}>
              $467
            </Typography>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={1.5}>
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
                  fontSize: "16px",
                  color: "rgba(0, 0, 0, 0.4)",
                },
              },
            }}
          />
          <Button
            variant="contained"
            sx={{
              backgroundColor: "black",
              color: "white",
              borderRadius: "62px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 500,
              px: 4,
              py: 1.5,
              minWidth: 119,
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
          sx={{
            backgroundColor: "black",
            color: "white",
            borderRadius: "62px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 500,
            py: 2,
            height: 60,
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
