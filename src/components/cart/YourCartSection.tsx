import AddIcon from "@mui/icons-material/Add"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import RemoveIcon from "@mui/icons-material/Remove"
import { Box, Grid, IconButton, Stack, Typography } from "@mui/material"
import React from "react"
import OrderSummarySection from "./OrderSummarySection"

const cartItems = [
  {
    id: 1,
    name: "Gradient Graphic T-shirt",
    size: "Large",
    color: "White",
    price: "$145",
    quantity: 1,
    image: "/assets/general/image8.png",
  },
  {
    id: 2,
    name: "Checkered Shirt",
    size: "Medium",
    color: "Red",
    price: "$180",
    quantity: 1,
    image: "/assets/general/image9.png",
  },
  {
    id: 3,
    name: "Skinny Fit Jeans",
    size: "Large",
    color: "Blue",
    price: "$240",
    quantity: 1,
    image: "/assets/general/image10.png",
  },
]

export const YourCartSection = () => {
  return (
    <>
      <Box sx={{ width: "100%", margin: "0 auto", maxWidth: 1240, mx: "auto", py: 1 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            fontSize: 40,
            mb: 3,
          }}>
          Your cart
        </Typography>
      </Box>

      <Box sx={{ width: "100%", margin: "0 auto", maxWidth: 1240, mx: "auto", pb: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={7}>
            <Box
              sx={{
                p: 2.5,
                border: "1px solid rgba(0, 0, 0, 0.1)",
                borderRadius: "20px",
                overflow: "hidden",
              }}>
              <Stack spacing={3}>
                {cartItems.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <Stack direction="row" spacing={2}>
                      <Box
                        sx={{
                          width: 124,
                          height: 124,
                          bgcolor: "#f0eeed",
                          borderRadius: "8.66px",
                          overflow: "hidden",
                          flexShrink: 0,
                        }}>
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </Box>

                      <Stack direction="row" justifyContent="space-between" sx={{ flex: 1 }}>
                        <Stack justifyContent="space-between" sx={{ height: 118 }}>
                          <Stack spacing={0.5}>
                            <Typography
                              sx={{
                                fontFamily: "Satoshi-Bold, Helvetica",
                                fontWeight: 700,
                                fontSize: "20px",
                                color: "#000",
                              }}>
                              {item.name}
                            </Typography>

                            <Stack spacing={1}>
                              <Typography
                                sx={{
                                  fontFamily: "Satoshi-Regular, Helvetica",
                                  fontSize: "14px",
                                }}>
                                <Box component="span" sx={{ color: "#000" }}>
                                  Size:{" "}
                                </Box>
                                <Box component="span" sx={{ color: "rgba(0,0,0,0.6)" }}>
                                  {item.size}
                                </Box>
                              </Typography>

                              <Typography
                                sx={{
                                  fontFamily: "Satoshi-Regular, Helvetica",
                                  fontSize: "14px",
                                }}>
                                <Box component="span" sx={{ color: "#000" }}>
                                  Color:{" "}
                                </Box>
                                <Box component="span" sx={{ color: "rgba(0,0,0,0.6)" }}>
                                  {item.color}
                                </Box>
                              </Typography>
                            </Stack>
                          </Stack>

                          <Typography
                            sx={{
                              fontFamily: "Satoshi-Bold, Helvetica",
                              fontWeight: 700,
                              fontSize: "24px",
                              color: "#000",
                            }}>
                            {item.price}
                          </Typography>
                        </Stack>

                        <Stack justifyContent="space-between" alignItems="flex-end" sx={{ width: 225, height: 124 }}>
                          <IconButton sx={{ width: 24, height: 24, p: 0 }}>
                            <DeleteOutlineIcon sx={{ color: "#FF3333", fontSize: 20 }} />
                          </IconButton>

                          <Stack
                            direction="row"
                            spacing={2.5}
                            alignItems="center"
                            sx={{
                              px: 2.5,
                              py: 1.5,
                              bgcolor: "#efefef",
                              borderRadius: "62px",
                            }}>
                            <IconButton sx={{ width: 20, height: 20, p: 0 }}>
                              <RemoveIcon sx={{ fontSize: 16 }} />
                            </IconButton>

                            <Typography
                              sx={{
                                fontFamily: "Satoshi-Medium, Helvetica",
                                fontWeight: 500,
                                fontSize: "14px",
                                color: "#000",
                              }}>
                              {item.quantity}
                            </Typography>

                            <IconButton sx={{ width: 20, height: 20, p: 0 }}>
                              <AddIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </Stack>
                    </Stack>

                    {index < cartItems.length - 1 && (
                      <Box
                        sx={{
                          width: "100%",
                          height: "1px",
                          bgcolor: "rgba(0, 0, 0, 0.1)",
                        }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12} md={5}>
            <OrderSummarySection />
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default YourCartSection
