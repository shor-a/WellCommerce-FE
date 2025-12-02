import ArrowBack from "@mui/icons-material/ArrowBack"
import ArrowForward from "@mui/icons-material/ArrowForward"
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown"
import Star from "@mui/icons-material/Star"
import StarBorder from "@mui/icons-material/StarBorder"
import StarHalf from "@mui/icons-material/StarHalf"
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Grid,
  MenuItem,
  Pagination,
  PaginationItem,
  Select,
  Stack,
  Typography,
} from "@mui/material"
import React, { useState } from "react"

const productsData = [
  {
    id: 1,
    name: "Gradient Graphic T-shirt",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Gradient+Graphic+T-shirt",
    rating: 3.5,
    price: 145,
    originalPrice: null,
    discount: null,
  },
  {
    id: 2,
    name: "Polo with Tipping Details",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Polo+with+Tipping+Details",
    rating: 4.5,
    price: 180,
    originalPrice: null,
    discount: null,
  },
  {
    id: 3,
    name: "Black Striped T-shirt",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Black+Striped+T-shirt",
    rating: 5.0,
    price: 120,
    originalPrice: 150,
    discount: 30,
  },
  {
    id: 4,
    name: "Skinny Fit Jeans",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Skinny+Fit+Jeans",
    rating: 3.5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: 5,
    name: "Checkered Shirt",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Checkered+Shirt",
    rating: 4.5,
    price: 180,
    originalPrice: null,
    discount: null,
  },
  {
    id: 6,
    name: "Sleeve Striped T-shirt",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Sleeve+Striped+T-shirt",
    rating: 4.5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
  {
    id: 7,
    name: "Vertical Striped Shirt",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Vertical+Striped+Shirt",
    rating: 5.0,
    price: 212,
    originalPrice: 232,
    discount: 20,
  },
  {
    id: 8,
    name: "Courage Graphic T-shirt",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Courage+Graphic+T-shirt",
    rating: 4.0,
    price: 145,
    originalPrice: null,
    discount: null,
  },
  {
    id: 9,
    name: "Loose Fit Bermuda Shorts",
    image: "https://via.placeholder.com/295x298/f0eeed/000000?text=Loose+Fit+Bermuda+Shorts",
    rating: 3.0,
    price: 80,
    originalPrice: null,
    discount: null,
  },
]

const renderStars = (rating: number) => {
  const stars = []
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  for (let i = 0; i < fullStars; i++) {
    stars.push(<Star key={`full-${i}`} sx={{ fontSize: 18, color: "#FFC633" }} />)
  }

  if (hasHalfStar) {
    stars.push(<StarHalf key="half" sx={{ fontSize: 18, color: "#FFC633" }} />)
  }

  const emptyStars = 5 - Math.ceil(rating)
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<StarBorder key={`empty-${i}`} sx={{ fontSize: 18, color: "#FFC633" }} />)
  }

  return stars
}

export const ProductsSection = () => {
  const [sortBy, setSortBy] = useState("Most Popular")
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography
            variant="h4"
            sx={{
              fontFamily: "Satoshi-Bold, Helvetica",
              fontWeight: 700,
              fontSize: 32,
            }}>
            Casual
          </Typography>

          <Stack direction="row" spacing={3} alignItems="center">
            <Typography
              sx={{
                fontFamily: "Satoshi-Regular, Helvetica",
                fontSize: 16,
                color: "rgba(0, 0, 0, 0.6)",
              }}>
              Showing 1-10 of 100 Products
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              <Typography
                sx={{
                  fontFamily: "Satoshi-Regular, Helvetica",
                  fontSize: 16,
                  color: "rgba(0, 0, 0, 0.6)",
                }}>
                Sort by:
              </Typography>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                sx={{
                  fontFamily: "Satoshi-Medium, Helvetica",
                  fontWeight: 500,
                  fontSize: 16,
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                  "& .MuiSelect-select": { padding: 0 },
                }}
                IconComponent={KeyboardArrowDown}>
                <MenuItem value="Most Popular">Most Popular</MenuItem>
                <MenuItem value="Newest">Newest</MenuItem>
                <MenuItem value="Price: Low to High">Price: Low to High</MenuItem>
                <MenuItem value="Price: High to Low">Price: High to Low</MenuItem>
              </Select>
            </Stack>
          </Stack>
        </Stack>

        <Grid container spacing={2.5}>
          {productsData.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card
                sx={{
                  boxShadow: "none",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                }}>
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    height: 298,
                    backgroundColor: "#f0eeed",
                    borderRadius: "20px",
                    objectFit: "cover",
                  }}
                />
                <CardContent sx={{ padding: "16px 0 0 0" }}>
                  <Stack spacing={1}>
                    <Typography
                      sx={{
                        fontFamily: "Satoshi-Bold, Helvetica",
                        fontWeight: 700,
                        fontSize: 20,
                      }}>
                      {product.name}
                    </Typography>

                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Stack direction="row" spacing={0.5}>
                        {renderStars(product.rating)}
                      </Stack>
                      <Typography
                        sx={{
                          fontFamily: "Satoshi-Regular, Helvetica",
                          fontSize: 14,
                        }}>
                        <Box component="span" sx={{ color: "black" }}>
                          {product.rating}
                        </Box>
                        <Box component="span" sx={{ color: "rgba(0, 0, 0, 0.6)" }}>
                          /5
                        </Box>
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <Typography
                        sx={{
                          fontFamily: "Satoshi-Bold, Helvetica",
                          fontWeight: 700,
                          fontSize: 24,
                        }}>
                        ${product.price}
                      </Typography>

                      {product.originalPrice && (
                        <>
                          <Typography
                            sx={{
                              fontFamily: "Satoshi-Bold, Helvetica",
                              fontWeight: 700,
                              fontSize: 24,
                              color: "rgba(0, 0, 0, 0.4)",
                              textDecoration: "line-through",
                            }}>
                            ${product.originalPrice}
                          </Typography>

                          <Chip
                            label={`-${product.discount}%`}
                            sx={{
                              backgroundColor: "rgba(255, 51, 51, 0.1)",
                              color: "#ff3333",
                              fontFamily: "Satoshi-Medium, Helvetica",
                              fontWeight: 500,
                              fontSize: 12,
                              height: 28,
                              borderRadius: "62px",
                            }}
                          />
                        </>
                      )}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ borderColor: "rgba(0, 0, 0, 0.1)", my: 3 }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            sx={{
              textTransform: "none",
              fontFamily: "Satoshi-Medium, Helvetica",
              fontWeight: 500,
              fontSize: 14,
              color: "black",
              borderColor: "rgba(0, 0, 0, 0.1)",
              borderRadius: "8px",
              padding: "8px 14px",
              "&:hover": {
                borderColor: "rgba(0, 0, 0, 0.2)",
                backgroundColor: "rgba(0, 0, 0, 0.02)",
              },
            }}>
            Previous
          </Button>

          <Pagination
            count={10}
            page={currentPage}
            onChange={(event, value) => setCurrentPage(value)}
            siblingCount={0}
            boundaryCount={1}
            renderItem={(item) => (
              <PaginationItem
                {...item}
                sx={{
                  fontFamily: "Satoshi-Medium, Helvetica",
                  fontWeight: 500,
                  fontSize: 14,
                  color: item.selected ? "black" : "rgba(0, 0, 0, 0.5)",
                  backgroundColor: item.selected ? "rgba(0, 0, 0, 0.06)" : "transparent",
                  borderRadius: "8px",
                  "&:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.08)",
                  },
                  "&.Mui-selected": {
                    backgroundColor: "rgba(0, 0, 0, 0.06)",
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.1)",
                    },
                  },
                }}
              />
            )}
          />

          <Button
            variant="outlined"
            endIcon={<ArrowForward />}
            sx={{
              textTransform: "none",
              fontFamily: "Satoshi-Medium, Helvetica",
              fontWeight: 500,
              fontSize: 14,
              color: "black",
              borderColor: "rgba(0, 0, 0, 0.1)",
              borderRadius: "8px",
              padding: "8px 14px",
              "&:hover": {
                borderColor: "rgba(0, 0, 0, 0.2)",
                backgroundColor: "rgba(0, 0, 0, 0.02)",
              },
            }}>
            Next
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}

export default ProductsSection
