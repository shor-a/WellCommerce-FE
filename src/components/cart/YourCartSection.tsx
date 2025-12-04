import AddIcon from "@mui/icons-material/Add"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import RemoveIcon from "@mui/icons-material/Remove"
import { Box, IconButton, Stack, Typography } from "@mui/material"
import Image from "next/image"

const cartItems = [
  {
    id: 1,
    name: "Gradient Graphic T-shirt",
    size: "Large",
    color: "White",
    price: 145,
    quantity: 1,
    image: "/assets/general/image8.png",
  },
  {
    id: 2,
    name: "Checkered Shirt",
    size: "Medium",
    color: "Red",
    price: 180,
    quantity: 1,
    image: "/assets/general/image10.png",
  },
  {
    id: 3,
    name: "Skinny Fit Jeans",
    size: "Large",
    color: "Blue",
    price: 240,
    quantity: 1,
    image: "/assets/general/image9.png",
  },
]

export const YourCartSection = () => {
  return (
    <>
      <Stack spacing={3}>
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Integral CF', sans-serif",
            fontWeight: 700,
            fontSize: "40px",
            color: "#000",
          }}>
          YOUR CART
        </Typography>
      </Stack>

      <Box
        sx={{
          border: "1px solid rgba(0, 0, 0, 0.1)",
          borderRadius: "20px",
          padding: "20px 24px",
        }}>
        <Stack spacing={3} divider={<Box sx={{ height: "1px", bgcolor: "rgba(0, 0, 0, 0.1)" }} />}>
          {cartItems.map((item) => (
            <Stack key={item.id} direction="row" spacing={2}>
              <Box
                sx={{
                  width: "124px",
                  height: "124px",
                  bgcolor: "#F0EEED",
                  borderRadius: "8.66px",
                  overflow: "hidden",
                  flexShrink: 0,
                }}>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={125}
                  height={125}
                  style={{
                    objectFit: "cover",
                  }}
                />
              </Box>

              <Stack direction="row" spacing={2} sx={{ flex: 1 }}>
                <Stack spacing={1} sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Satoshi', sans-serif",
                      fontWeight: 700,
                      fontSize: "20px",
                      color: "#000",
                    }}>
                    {item.name}
                  </Typography>

                  <Stack spacing={0.5}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Satoshi', sans-serif",
                        fontSize: "14px",
                        color: "#000",
                      }}>
                      Size:{" "}
                      <Box component="span" sx={{ color: "rgba(0, 0, 0, 0.6)" }}>
                        {item.size}
                      </Box>
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Satoshi', sans-serif",
                        fontSize: "14px",
                        color: "#000",
                      }}>
                      Color:{" "}
                      <Box component="span" sx={{ color: "rgba(0, 0, 0, 0.6)" }}>
                        {item.color}
                      </Box>
                    </Typography>
                  </Stack>

                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: "'Satoshi', sans-serif",
                      fontWeight: 700,
                      fontSize: "24px",
                      color: "#000",
                      mt: "auto",
                    }}>
                    ${item.price}
                  </Typography>
                </Stack>

                <Stack spacing={2} alignItems="flex-end" justifyContent="space-between" sx={{ width: "225px" }}>
                  <IconButton size="small" sx={{ color: "#FF3333" }}>
                    <DeleteOutlineIcon />
                  </IconButton>

                  <Stack
                    direction="row"
                    spacing={2.5}
                    alignItems="center"
                    sx={{
                      bgcolor: "#F0F0F0",
                      borderRadius: "62px",
                      padding: "12px 20px",
                    }}>
                    <IconButton size="small" sx={{ width: "20px", height: "20px", padding: 0 }}>
                      <RemoveIcon sx={{ fontSize: "16px" }} />
                    </IconButton>

                    <Typography
                      sx={{
                        fontFamily: "'Satoshi', sans-serif",
                        fontWeight: 500,
                        fontSize: "14px",
                        color: "#000",
                        minWidth: "20px",
                        textAlign: "center",
                      }}>
                      {item.quantity}
                    </Typography>

                    <IconButton size="small" sx={{ width: "20px", height: "20px", padding: 0 }}>
                      <AddIcon sx={{ fontSize: "16px" }} />
                    </IconButton>
                  </Stack>
                </Stack>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Box>
    </>
  )
}

export default YourCartSection
