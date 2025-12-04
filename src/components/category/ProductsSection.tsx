import { ArrowBack, ArrowForward, KeyboardArrowDown, Star, StarBorder, StarHalf } from "@mui/icons-material"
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
import { useState } from "react"
import Link from "next/link"

const products = [
  { id: 1, name: "Gradient Graphic T-shirt", image: "/assets/general/image7.png", rating: 3.5, price: 145 },
  { id: 2, name: "Polo with Tipping Details", image: "/assets/general/image8.png", rating: 4.5, price: 180 },
  {
    id: 3,
    name: "Black Striped T-shirt",
    image: "/assets/general/image9.png",
    rating: 5.0,
    price: 120,
    originalPrice: 150,
    discount: 30,
  },
  { id: 4, name: "Skinny Fit Jeans", image: "/assets/general/image10.png", rating: 3.5, price: 240, originalPrice: 260, discount: 20 },
  { id: 5, name: "Checkered Shirt", image: "/assets/general/image11.png", rating: 4.5, price: 180 },
  {
    id: 6,
    name: "Sleeve Striped T-shirt",
    image: "/assets/general/image12.png",
    rating: 4.5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
  {
    id: 7,
    name: "Vertical Striped Shirt",
    image: "/assets/general/image13.png",
    rating: 5.0,
    price: 212,
    originalPrice: 232,
    discount: 20,
  },
  { id: 8, name: "Courage Graphic T-shirt", image: "/assets/general/image14.png", rating: 4.0, price: 145 },
  { id: 9, name: "Loose Fit Bermuda Shorts", image: "/assets/general/image14.png", rating: 3.0, price: 80 },
]

const renderStars = (rating: number) => {
  const full = Math.floor(rating)
  const hasHalf = rating % 1 !== 0
  const empty = 5 - Math.ceil(rating)
  const starSx = { fontSize: 18, color: "#FFC633" }

  return (
    <>
      {[...Array(full)].map((_, i) => (
        <Star key={`f${i}`} sx={starSx} />
      ))}
      {hasHalf && <StarHalf key="h" sx={starSx} />}
      {[...Array(empty)].map((_, i) => (
        <StarBorder key={`e${i}`} sx={starSx} />
      ))}
    </>
  )
}

const btnSx = {
  textTransform: "none",
  fontWeight: 500,
  fontSize: 14,
  color: "#000",
  borderColor: "rgba(0,0,0,0.1)",
  borderRadius: "8px",
  px: 1.75,
  py: 1,
  "&:hover": { borderColor: "rgba(0,0,0,0.2)", bgcolor: "rgba(0,0,0,0.02)" },
}

export const ProductsSection = () => {
  const [sortBy, setSortBy] = useState("Most Popular")
  const [page, setPage] = useState(1)

  return (
    <Box sx={{ width: "100%" }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, fontSize: 32 }}>
            Casual
          </Typography>
          <Stack direction="row" spacing={3} alignItems="center">
            <Typography sx={{ fontSize: 16, color: "rgba(0,0,0,0.6)" }}>Showing 1-10 of 100 Products</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography sx={{ fontSize: 16, color: "rgba(0,0,0,0.6)" }}>Sort by:</Typography>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                sx={{
                  fontWeight: 500,
                  fontSize: 16,
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                  "& .MuiSelect-select": { p: 0 },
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
          {products.map((p) => (
            <Grid size={4} key={p.id}>
              <Link href="/product" style={{ textDecoration: "none", color: "inherit" }}>
                <Card sx={{ boxShadow: "none", bgcolor: "transparent", cursor: "pointer" }}>
                <CardMedia
                  component="img"
                  image={p.image}
                  alt={p.name}
                  sx={{ height: 298, bgcolor: "#f0eeed", borderRadius: "20px", objectFit: "cover" }}
                />
                <CardContent sx={{ p: "16px 0 0 0" }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontWeight: 700, fontSize: 20 }}>{p.name}</Typography>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Stack direction="row" spacing={0.5}>
                        {renderStars(p.rating)}
                      </Stack>
                      <Typography sx={{ fontSize: 14 }}>
                        <Box component="span" sx={{ color: "#000" }}>
                          {p.rating}
                        </Box>
                        <Box component="span" sx={{ color: "rgba(0,0,0,0.6)" }}>
                          /5
                        </Box>
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <Typography sx={{ fontWeight: 700, fontSize: 24 }}>${p.price}</Typography>
                      {p.originalPrice && (
                        <>
                          <Typography sx={{ fontWeight: 700, fontSize: 24, color: "rgba(0,0,0,0.4)", textDecoration: "line-through" }}>
                            ${p.originalPrice}
                          </Typography>
                          <Chip
                            label={`-${p.discount}%`}
                            sx={{
                              bgcolor: "rgba(255,51,51,0.1)",
                              color: "#ff3333",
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
              </Link>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ borderColor: "rgba(0,0,0,0.1)", my: 3 }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Button variant="outlined" startIcon={<ArrowBack />} sx={btnSx}>
            Previous
          </Button>
          <Pagination
            count={10}
            page={page}
            onChange={(_, v) => setPage(v)}
            siblingCount={0}
            boundaryCount={1}
            renderItem={(item) => (
              <PaginationItem
                {...item}
                sx={{
                  fontWeight: 500,
                  fontSize: 14,
                  color: item.selected ? "#000" : "rgba(0,0,0,0.5)",
                  bgcolor: item.selected ? "rgba(0,0,0,0.06)" : "transparent",
                  borderRadius: "8px",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.08)" },
                  "&.Mui-selected": { bgcolor: "rgba(0,0,0,0.06)", "&:hover": { bgcolor: "rgba(0,0,0,0.1)" } },
                }}
              />
            )}
          />
          <Button variant="outlined" endIcon={<ArrowForward />} sx={btnSx}>
            Next
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}

export default ProductsSection
