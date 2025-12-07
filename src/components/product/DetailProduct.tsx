"use client"

import AddIcon from "@mui/icons-material/Add"
import CheckIcon from "@mui/icons-material/Check"
import RemoveIcon from "@mui/icons-material/Remove"
import { Box, Button, Chip, Divider, IconButton, Rating, Stack, Typography } from "@mui/material"
import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { thumbnailImg, collectionsProduct, colors, sizes } from "@/constants/ConstData"
import { useCart } from "@/hooks/useCart"

export default function ProductSection({ productId }: { productId: string }) {
  const router = useRouter()
  const { addToCart } = useCart()
  const [selectedColor, setSelectedColor] = useState(colors[0]?.id)
  const [selectedSize, setSelectedSize] = useState(sizes[2]?.id)
  const [quantity, setQuantity] = useState(1)

  const product = useMemo(() => collectionsProduct.find((p) => p.id === Number(productId)), [productId])
  const selectedThumb = useMemo(() => thumbnailImg.find((item) => item.id === Number(productId)), [productId])

  const thumbnailImages = selectedThumb?.smImages ?? []
  const mainImage = selectedThumb?.mainImage ?? ""

  const handleColorClick = (colorId: number) => {
    setSelectedColor(colorId)
  }

  const handleSizeClick = (sizeId: number) => {
    setSelectedSize(sizeId)
  }

  const handleQuantityIncrease = () => {
    setQuantity(quantity + 1)
  }

  const handleQuantityDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  return (
    // <Stack spacing={0} sx={{ width: "100%", maxWidth: "1240px", margin: "0 auto" }}>
    <Stack direction="row" spacing={3.5} sx={{ width: "100%", maxWidth: "1240px", margin: "0 auto", height: "612px", p: "15px" }}>
      <Stack spacing={1.75}>
        {thumbnailImages.map((img, index) => (
          <Box
            key={index}
            component="img"
            src={img}
            alt={`Thumbnail ${index + 1}`}
            sx={{
              width: "152px",
              height: index === 1 ? "168px" : "167px",
              objectFit: "cover",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          />
        ))}
      </Stack>

      <Box
        component="img"
        src={mainImage}
        alt="Main product"
        sx={{
          width: "444px",
          height: "530px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />

      <Stack spacing={2} sx={{ width: "600px", position: "relative" }}>
        <Typography
          variant="h3"
          sx={{
            fontFamily: "Integral CF, sans-serif",
            fontWeight: 700,
            fontSize: "40px",
            lineHeight: "48px",
            color: "#000",
          }}>
          {product?.name || "Product Not Found"}
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center">
          <Rating value={product?.rating || 0} precision={0.5} readOnly size="medium" />
          <Typography
            sx={{
              fontFamily: "Satoshi, sans-serif",
              fontSize: "16px",
              color: "#000",
            }}>
            {product?.rating || 0}
            <span style={{ color: "#00000099" }}>/5</span>
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Typography
            sx={{
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 700,
              fontSize: "32px",
              color: "#000",
            }}>
            ${product?.price || 0}
          </Typography>
          {product?.originalPrice && (
            <>
              <Typography
                sx={{
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 700,
                  fontSize: "32px",
                  color: "#0000004c",
                  textDecoration: "line-through",
                }}>
                ${product.originalPrice}
              </Typography>
              <Chip
                label={`-${product.discount}%`}
                sx={{
                  bgcolor: "#ff33331a",
                  color: "#ff3333",
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  borderRadius: "62px",
                  height: "34px",
                }}
              />
            </>
          )}
        </Stack>

        <Typography
          sx={{
            fontFamily: "Satoshi, sans-serif",
            fontSize: "16px",
            lineHeight: "22px",
            color: "#00000099",
            maxWidth: "590px",
          }}>
          {product?.description}
        </Typography>

        <Divider sx={{ width: "590px" }} />

        <Box>
          <Typography
            sx={{
              fontFamily: "Satoshi, sans-serif",
              fontSize: "16px",
              color: "#00000099",
              mb: 2,
            }}>
            Select Colors
          </Typography>
          <Stack direction="row" spacing={2}>
            {colors.map((colorItem) => (
              <Box
                key={colorItem.id}
                onClick={() => handleColorClick(colorItem.id)}
                sx={{
                  width: "37px",
                  height: "37px",
                  borderRadius: "50%",
                  bgcolor: colorItem.value,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border:
                    selectedColor === colorItem.id
                      ? "1px solid #000"
                      : colorItem.value === "#FFFFFF"
                      ? "1px solid rgba(0,0,0,0.1)"
                      : "none",
                  position: "relative",
                }}>
                {selectedColor === colorItem.id && (
                  <CheckIcon sx={{ color: colorItem.value === "#FFFFFF" ? "#000" : "#fff", fontSize: "20px" }} />
                )}
              </Box>
            ))}
          </Stack>
        </Box>

        <Divider sx={{ width: "590px" }} />

        <Box>
          <Typography
            sx={{
              fontFamily: "Satoshi, sans-serif",
              fontSize: "16px",
              color: "#00000099",
              mb: 2,
            }}>
            Choose Size
          </Typography>
          <Stack direction="row" spacing={1.5}>
            {sizes.map((size) => (
              <Button
                key={size.id}
                onClick={() => handleSizeClick(size.id)}
                variant={selectedSize === size.id ? "contained" : "outlined"}
                sx={{
                  borderRadius: "62px",
                  px: 3,
                  py: 1.5,
                  fontFamily: "Satoshi, sans-serif",
                  fontSize: "16px",
                  textTransform: "none",
                  bgcolor: selectedSize === size.id ? "#000" : "#efefef",
                  color: selectedSize === size.id ? "#fff" : "#00000099",
                  border: "none",
                  fontWeight: selectedSize === size.id ? 500 : 400,
                  "&:hover": {
                    bgcolor: selectedSize === size.id ? "#000" : "#e0e0e0",
                    border: "none",
                  },
                }}>
                {size.label}
              </Button>
            ))}
          </Stack>
        </Box>

        <Divider sx={{ width: "590px" }} />

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{
              bgcolor: "#efefef",
              borderRadius: "62px",
              px: 2.5,
              py: 2,
              width: "170px",
              justifyContent: "space-between",
            }}>
            <IconButton onClick={handleQuantityDecrease} size="small" sx={{ p: 0 }}>
              <RemoveIcon sx={{ fontSize: "20px" }} />
            </IconButton>
            <Typography
              sx={{
                fontFamily: "Satoshi, sans-serif",
                fontWeight: 500,
                fontSize: "16px",
                color: "#000",
              }}>
              {quantity}
            </Typography>
            <IconButton onClick={handleQuantityIncrease} size="small" sx={{ p: 0 }}>
              <AddIcon sx={{ fontSize: "20px" }} />
            </IconButton>
          </Stack>

          <Button
            variant="contained"
            onClick={() => {
              const size = sizes.find((s) => s.id === selectedSize)?.label || ""
              const color = colors.find((c) => c.id === selectedColor)?.name || ""
              for (let i = 0; i < quantity; i++) {
                addToCart(Number(productId), size, color, product?.price || 0)
              }
            }}
            sx={{
              bgcolor: "#000",
              color: "#fff",
              borderRadius: "62px",
              px: 4,
              py: 2,
              width: "200px",
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#333",
              },
            }}>
            Add to Cart
          </Button>

          <Button
            variant="outlined"
            onClick={() => router.push("/cart")}
            sx={{
              borderColor: "#000",
              color: "#000",
              borderRadius: "62px",
              px: 4,
              py: 2,
              width: "200px",
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              textTransform: "none",
              "&:hover": {
                borderColor: "#000",
                bgcolor: "#f5f5f5",
              },
            }}>
            Checkout
          </Button>
        </Stack>
      </Stack>
    </Stack>
  )
}
