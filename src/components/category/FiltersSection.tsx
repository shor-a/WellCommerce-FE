import CheckCircle from "@mui/icons-material/CheckCircle"
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight"
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp"
import TuneOutlined from "@mui/icons-material/TuneOutlined"
import { Box, Button, Chip, Divider, List, ListItem, ListItemText, Slider, Stack, Typography } from "@mui/material"
import React, { useState } from "react"

const categories = [{ label: "T-shirts" }, { label: "Shorts" }, { label: "Shirts" }, { label: "Hoodie" }, { label: "Jeans" }]

const colors = [
  { name: "green", value: "#00C12B" },
  { name: "red", value: "#F50606" },
  { name: "yellow", value: "#F5DD06" },
  { name: "orange", value: "#F57906" },
  { name: "cyan", value: "#06CAF5" },
  { name: "blue", value: "#063AF5", selected: true },
  { name: "purple", value: "#7D06F5" },
  { name: "pink", value: "#F506A4" },
  { name: "white", value: "#FFFFFF" },
  { name: "black", value: "#000000" },
]

const sizes = [
  { label: "XX-Small" },
  { label: "X-Small" },
  { label: "Small" },
  { label: "Medium" },
  { label: "Large", selected: true },
  { label: "X-Large" },
  { label: "XX-Large" },
  { label: "3X-Large" },
  { label: "4X-Large" },
]

const dressStyles = [{ label: "Casual" }, { label: "Formal" }, { label: "Party" }, { label: "Gym" }]

export const FiltersSection = (): JSX.Element => {
  const [priceRange, setPriceRange] = useState<number[]>([50, 200])
  const [selectedColors, setSelectedColors] = useState<string[]>(["blue"])
  const [selectedSize, setSelectedSize] = useState<string>("Large")

  const handlePriceChange = (event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as number[])
  }

  const handleColorClick = (colorName: string) => {
    setSelectedColors((prev) => (prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]))
  }

  const handleSizeClick = (size: string) => {
    setSelectedSize(size)
  }

  return (
    <Box
      sx={{
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        overflow: "hidden",
      }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "20px", color: "#000" }}>
            Filters
          </Typography>
          <TuneOutlined sx={{ color: "rgba(0, 0, 0, 0.6)" }} />
        </Stack>

        <Divider />

        <List disablePadding>
          {categories.map((category, index) => (
            <ListItem
              key={index}
              onClick={() => {}}
              sx={{
                px: 0,
                py: 1.25,
                cursor: "pointer",
                "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
              }}>
              <ListItemText
                primary={category.label}
                primaryTypographyProps={{
                  sx: {
                    fontSize: "16px",
                    color: "rgba(0, 0, 0, 0.6)",
                  },
                }}
              />
              <KeyboardArrowRight sx={{ color: "rgba(0, 0, 0, 0.6)", fontSize: "16px" }} />
            </ListItem>
          ))}
        </List>

        <Divider />

        <Stack spacing={2.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "20px", color: "#000" }}>
              Price
            </Typography>
            <KeyboardArrowUp sx={{ fontSize: "16px", color: "#000" }} />
          </Stack>

          <Box sx={{ px: 0.5 }}>
            <Slider
              value={priceRange}
              onChange={handlePriceChange}
              min={0}
              max={300}
              sx={{
                color: "#000",
                "& .MuiSlider-track": {
                  backgroundColor: "#000",
                  border: "none",
                },
                "& .MuiSlider-rail": {
                  backgroundColor: "#EFEFEF",
                },
                "& .MuiSlider-thumb": {
                  backgroundColor: "#000",
                  width: 20,
                  height: 20,
                },
              }}
            />
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
              <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>${priceRange[0]}</Typography>
              <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>${priceRange[1]}</Typography>
            </Stack>
          </Box>
        </Stack>

        <Divider />

        <Stack spacing={2.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "20px", color: "#000" }}>
              Colors
            </Typography>
            <KeyboardArrowUp sx={{ fontSize: "16px", color: "#000" }} />
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {colors.map((color, index) => (
              <Box
                key={index}
                onClick={() => handleColorClick(color.name)}
                sx={{
                  width: 37,
                  height: 37,
                  borderRadius: "50%",
                  backgroundColor: color.value,
                  border: color.value === "#FFFFFF" ? "1px solid rgba(0, 0, 0, 0.1)" : "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}>
                {selectedColors.includes(color.name) && (
                  <CheckCircle
                    sx={{
                      color: color.value === "#FFFFFF" ? "#000" : "#FFF",
                      fontSize: "20px",
                    }}
                  />
                )}
              </Box>
            ))}
          </Stack>
        </Stack>

        <Divider />

        <Stack spacing={2.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "20px", color: "#000" }}>
              Size
            </Typography>
            <KeyboardArrowUp sx={{ fontSize: "16px", color: "#000" }} />
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {sizes.map((size, index) => (
              <Chip
                key={index}
                label={size.label}
                onClick={() => handleSizeClick(size.label)}
                sx={{
                  backgroundColor: selectedSize === size.label ? "#000" : "#EFEFEF",
                  color: selectedSize === size.label ? "#FFF" : "rgba(0, 0, 0, 0.6)",
                  fontSize: "14px",
                  fontWeight: selectedSize === size.label ? 500 : 400,
                  borderRadius: "62px",
                  px: 2.5,
                  py: 1.25,
                  height: "auto",
                  "& .MuiChip-label": {
                    px: 0,
                  },
                  cursor: "pointer",
                }}
              />
            ))}
          </Stack>
        </Stack>

        <Divider />

        <Stack spacing={2.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "20px", color: "#000" }}>
              Dress Style
            </Typography>
            <KeyboardArrowUp sx={{ fontSize: "16px", color: "#000" }} />
          </Stack>

          <List disablePadding>
            {dressStyles.map((style, index) => (
              <ListItem
                key={index}
                onClick={() => {}}
                sx={{
                  px: 0,
                  py: 1.25,
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
                }}>
                <ListItemText
                  primary={style.label}
                  primaryTypographyProps={{
                    sx: {
                      fontSize: "16px",
                      color: "rgba(0, 0, 0, 0.6)",
                    },
                  }}
                />
                <KeyboardArrowRight sx={{ color: "rgba(0, 0, 0, 0.6)", fontSize: "16px" }} />
              </ListItem>
            ))}
          </List>
        </Stack>

        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: "#000",
            color: "#FFF",
            borderRadius: "62px",
            textTransform: "none",
            fontSize: "14px",
            fontWeight: 500,
            py: 2,
            "&:hover": {
              backgroundColor: "#333",
            },
          }}>
          Apply Filter
        </Button>
      </Stack>
    </Box>
  )
}

export default FiltersSection
