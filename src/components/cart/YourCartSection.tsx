import AddIcon from "@mui/icons-material/Add"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import RemoveIcon from "@mui/icons-material/Remove"
import { Box, Grid, IconButton, Stack, Typography } from "@mui/material"
import React from "react"
import OrderSummarySection from "./OrderSummarySection"
import { collectionsProduct, Product } from "@/constants/ConstData"
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart"
import { useCart } from "@/hooks/useCart"

export const YourCartSection = () => {
  const { cart: cartItems, updateQuantity, removeLastVariant } = useCart()
  const filterProduct: Product[] = collectionsProduct.filter((product) => cartItems.some((cart) => cart.id === product.id))
  // alert(JSON.stsringify(cartItems))
  return (
    <>
      <Box sx={{ width: "85%", margin: "0 auto", maxWidth: 1240, mx: "auto", py: 1 }}>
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

      <Box sx={{ width: "85%", margin: "0 auto", maxWidth: 1240, mx: "auto", pb: 2 }}>
        {cartItems.length === 0 ? (
          <Box
            sx={{
              p: 2,
              border: "1px solid rgba(0, 0, 0, 0.1)",
              borderRadius: "20px",
              overflow: "hidden",
              mb: 1,
              display: "flex",
              justifyContent: "center",
              gap: 2,
            }}>
            <AddShoppingCartIcon sx={{ color: "#000000ff", fontSize: 40 }} />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 400,
                fontSize: 30,
                mb: 0,
              }}>
              There is no item in the cart, please add an item to checkout
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            <Grid size={6}>
              <Box
                sx={{
                  p: 2.5,
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}>
                <Stack spacing={3}>
                  {cartItems.map((item) => {
                    const product = collectionsProduct.find((p) => p.id === item.id)
                    return (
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
                              src={product?.image}
                              alt={product?.name}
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
                                  {product?.name}
                                </Typography>

                                <Stack spacing={1}>
                                  {Object.entries(
                                    item.variants.reduce((acc, v) => {
                                      const key = `${v.size}-${v.color}`
                                      acc[key] = acc[key] ? acc[key] + 1 : 1
                                      return acc
                                    }, {} as Record<string, number>)
                                  ).map(([key, count]) => {
                                    const [size, color] = key.split('-')
                                    return (
                                      <Typography
                                        key={key}
                                        sx={{
                                          fontFamily: "Satoshi-Regular, Helvetica",
                                          fontSize: "14px",
                                        }}>
                                        <Box component="span" sx={{ color: "#000" }}>
                                          Size: {size} | Color: {color} {count > 1 ? `(x${count})` : ''}
                                        </Box>
                                      </Typography>
                                    )
                                  })}
                                </Stack>
                              </Stack>

                              <Typography
                                sx={{
                                  fontFamily: "Satoshi-Bold, Helvetica",
                                  fontWeight: 700,
                                  fontSize: "24px",
                                  color: "#000",
                                }}>
                                ${item.totalPrice}
                              </Typography>
                            </Stack>

                            <Stack justifyContent="space-between" alignItems="flex-end" sx={{ width: 225, height: 124 }}>
                              <IconButton
                                sx={{ width: 24, height: 24, p: 0 }}
                                onClick={() => removeLastVariant(item.id, product?.price || 0)}>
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
                                <IconButton
                                  sx={{ width: 20, height: 20, p: 0 }}
                                  onClick={() => updateQuantity(item.id, -1, (product?.price || 0) * -1)}>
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

                                <IconButton
                                  sx={{ width: 20, height: 20, p: 0 }}
                                  onClick={() => updateQuantity(item.id, 1, product?.price || 0)}>
                                  <AddIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Stack>
                            </Stack>
                          </Stack>
                        </Stack>

                        <Box
                          sx={{
                            width: "100%",
                            height: "1px",
                            bgcolor: "rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </React.Fragment>
                    )
                  })}
                </Stack>
              </Box>
            </Grid>
            <Grid size={6}>
              <OrderSummarySection cartItems={cartItems} />
            </Grid>
          </Grid>
        )}
      </Box>
    </>
  )
}

export default YourCartSection
