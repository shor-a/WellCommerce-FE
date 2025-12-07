"use client"

import AddIcon from "@mui/icons-material/Add"
import CheckIcon from "@mui/icons-material/Check"
import RemoveIcon from "@mui/icons-material/Remove"
import { Box, Button, Chip, Divider, IconButton, Rating, Stack, Typography } from "@mui/material"
import React, { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { collectionsProduct } from "@/constants/ConstData"

// const thumbnailImages = ["/assets/productdetail/image1.png", "/assets/productdetail/image2.png", "/assets/productdetail/image2.png"]
// const mainImage = "/assets/productdetail/image6.png"

const thumbnailImages = ["/assets/clothes/image1.png", "/assets/productdetail/image2.png", "/assets/productdetail/image2.png"]
const mainImage = "/assets/clothes/image6.png"

const colors = [
  { id: 1, color: "#4F4631", selected: true },
  { id: 2, color: "#314F4A", selected: false },
  { id: 3, color: "#31344F", selected: false },
]

const sizes = [
  { id: 1, label: "Small", selected: false },
  { id: 2, label: "Medium", selected: false },
  { id: 3, label: "Large", selected: true },
  { id: 4, label: "X-Large", selected: false },
]

export default function ProductSection({ productId }: { productId: string }) {
  const router = useRouter()
  const [selectedColor, setSelectedColor] = useState(1)
  const [selectedSize, setSelectedSize] = useState(3)
  const [quantity, setQuantity] = useState(1)

  const product = useMemo(() => collectionsProduct.find((p) => p.id === Number(productId)), [productId])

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
          This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort
          and style.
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
                  bgcolor: colorItem.color,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: selectedColor === colorItem.id ? "1px solid #000" : "none",
                  position: "relative",
                }}>
                {selectedColor === colorItem.id && <CheckIcon sx={{ color: "#fff", fontSize: "20px" }} />}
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
            onClick={() => router.push("/cart")}
            sx={{
              bgcolor: "#000",
              color: "#fff",
              borderRadius: "62px",
              px: 6.75,
              py: 2,
              width: "400px",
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
        </Stack>
      </Stack>
    </Stack>
  )
}
