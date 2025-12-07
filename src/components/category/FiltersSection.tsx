import { CheckCircle, KeyboardArrowRight, KeyboardArrowUp, TuneOutlined } from "@mui/icons-material"
import { Box, Button, Chip, Divider, List, ListItem, ListItemText, Slider, Stack, Typography } from "@mui/material"
import { useState } from "react"
import { colors, sizes, categories, dressStyles } from "@/constants/ConstData"
import { FiltersSectionProps } from "@/constants/ConstData"

export const FiltersSection = ({
  priceRange,
  onPriceChange,
  selectedCategories,
  onCategoryChange,
  selectedDressStyles,
  onDressStyleChange,
}: FiltersSectionProps) => {
  const [selectedColors, setSelectedColors] = useState([6])
  const [selectedSize, setSelectedSize] = useState(3)
  const [priceExpanded, setPriceExpanded] = useState(true)
  const [colorsExpanded, setColorsExpanded] = useState(false)
  const [sizeExpanded, setSizeExpanded] = useState(true)
  const [categoryExpanded, setCategoryExpanded] = useState(true)
  const [dressStyleExpanded, setDressStyleExpanded] = useState(false)

  const toggleColor = (id: number) => setSelectedColors((p) => (p.includes(id) ? p.filter((c) => c !== id) : [...p, id]))
  const toggleCategory = (cat: string) =>
    onCategoryChange(selectedCategories.includes(cat) ? selectedCategories.filter((c) => c !== cat) : [...selectedCategories, cat])
  const toggleDressStyle = (style: string) =>
    onDressStyleChange(
      selectedDressStyles.includes(style) ? selectedDressStyles.filter((s) => s !== style) : [...selectedDressStyles, style]
    )

  return (
    <Box sx={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "20px", overflow: "hidden" }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 20 }}>
            Filters
          </Typography>
          <TuneOutlined sx={{ color: "rgba(0,0,0,0.6)" }} />
        </Stack>
        <Divider />
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          onClick={() => setCategoryExpanded(!categoryExpanded)}
          sx={{ cursor: "pointer" }}>
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 20 }}>
            Category
          </Typography>
          <KeyboardArrowUp
            sx={{ fontSize: 16, transform: categoryExpanded ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }}
          />
        </Stack>
        {categoryExpanded && (
          <List disablePadding>
            {categories.map((cat, i) => (
              <ListItem
                key={i}
                onClick={() => toggleCategory(cat)}
                sx={{
                  px: 0,
                  py: 1.25,
                  cursor: "pointer",
                  bgcolor: selectedCategories.includes(cat) ? "rgba(0,0,0,0.06)" : "transparent",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.04)" },
                }}>
                <ListItemText
                  primary={cat}
                  primaryTypographyProps={{
                    sx: {
                      pl: 2,
                      fontSize: 16,
                      color: selectedCategories.includes(cat) ? "#000" : "rgba(0,0,0,0.6)",
                      fontWeight: selectedCategories.includes(cat) ? 600 : 400,
                    },
                  }}
                />
                {selectedCategories.includes(cat) && <CheckCircle sx={{ color: "#000", fontSize: 16, mr: 1 }} />}
              </ListItem>
            ))}
          </List>
        )}
        <Divider />
        <Stack spacing={2.5}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            onClick={() => setDressStyleExpanded(!dressStyleExpanded)}
            sx={{ cursor: "pointer" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 20 }}>
              Dress Style
            </Typography>
            <KeyboardArrowUp
              sx={{ fontSize: 16, transform: dressStyleExpanded ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }}
            />
          </Stack>
          {dressStyleExpanded && (
            <List disablePadding>
              {dressStyles.map((style, i) => (
                <ListItem
                  key={i}
                  onClick={() => toggleDressStyle(style)}
                  sx={{
                    px: 0,
                    py: 1.25,
                    cursor: "pointer",
                    bgcolor: selectedDressStyles.includes(style) ? "rgba(0,0,0,0.06)" : "transparent",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.04)" },
                  }}>
                  <ListItemText
                    primary={style}
                    primaryTypographyProps={{
                      sx: {
                        pl: 2,
                        fontSize: 16,
                        color: selectedDressStyles.includes(style) ? "#000" : "rgba(0,0,0,0.6)",
                        fontWeight: selectedDressStyles.includes(style) ? 600 : 400,
                      },
                    }}
                  />
                  {selectedDressStyles.includes(style) && <CheckCircle sx={{ color: "#000", fontSize: 16, mr: 1 }} />}
                </ListItem>
              ))}
            </List>
          )}
        </Stack>
        <Divider />
        <Stack spacing={2.5}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            onClick={() => setPriceExpanded(!priceExpanded)}
            sx={{ cursor: "pointer" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 20 }}>
              Price
            </Typography>
            <KeyboardArrowUp
              sx={{ fontSize: 16, transform: priceExpanded ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }}
            />
          </Stack>
          {priceExpanded && (
            <Box sx={{ px: 0.5 }}>
              <Slider
                value={priceRange}
                onChange={(_, v) => onPriceChange(v as number[])}
                min={0}
                max={300}
                sx={{
                  color: "#000",
                  "& .MuiSlider-track": { bgcolor: "#000", border: "none" },
                  "& .MuiSlider-rail": { bgcolor: "#EFEFEF" },
                  "& .MuiSlider-thumb": { bgcolor: "#000", width: 20, height: 20 },
                }}
              />
              <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 500 }}>${priceRange[0]}</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 500 }}>${priceRange[1]}</Typography>
              </Stack>
            </Box>
          )}
        </Stack>
        <Divider />
        <Stack spacing={2.5}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            onClick={() => setColorsExpanded(!colorsExpanded)}
            sx={{ cursor: "pointer" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 20 }}>
              Colors
            </Typography>
            <KeyboardArrowUp
              sx={{ fontSize: 16, transform: colorsExpanded ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }}
            />
          </Stack>
          {colorsExpanded && (
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {colors.map((c) => (
                <Box
                  key={c.id}
                  onClick={() => toggleColor(c.id)}
                  sx={{
                    width: 37,
                    height: 37,
                    borderRadius: "50%",
                    bgcolor: c.value,
                    border: c.value === "#FFFFFF" ? "1px solid rgba(0,0,0,0.1)" : "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  {selectedColors.includes(c.id) && (
                    <CheckCircle sx={{ color: c.value === "#FFFFFF" ? "#000" : "#FFF", fontSize: 20 }} />
                  )}
                </Box>
              ))}
            </Stack>
          )}
        </Stack>
        <Divider />
        <Stack spacing={2.5}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            onClick={() => setSizeExpanded(!sizeExpanded)}
            sx={{ cursor: "pointer" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 20 }}>
              Size
            </Typography>
            <KeyboardArrowUp
              sx={{ fontSize: 16, transform: sizeExpanded ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }}
            />
          </Stack>
          {sizeExpanded && (
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {sizes.map((s) => (
                <Chip
                  key={s.id}
                  label={s.label}
                  onClick={() => setSelectedSize(s.id)}
                  sx={{
                    bgcolor: selectedSize === s.id ? "#000" : "#EFEFEF",
                    color: selectedSize === s.id ? "#FFF" : "rgba(0,0,0,0.6)",
                    fontSize: 14,
                    fontWeight: selectedSize === s.id ? 500 : 400,
                    borderRadius: "62px",
                    px: 2.5,
                    py: 1.25,
                    height: "auto",
                    "& .MuiChip-label": { px: 0 },
                    cursor: "pointer",
                  }}
                />
              ))}
            </Stack>
          )}
        </Stack>
        <Divider />

        <Button
          variant="contained"
          fullWidth
          onClick={() => {
            onPriceChange([...priceRange])
            onCategoryChange([...selectedCategories])
            onDressStyleChange([...selectedDressStyles])
          }}
          sx={{
            bgcolor: "#000",
            color: "#FFF",
            borderRadius: "62px",
            textTransform: "none",
            fontSize: 14,
            fontWeight: 500,
            py: 2,
            "&:hover": { bgcolor: "#333" },
          }}>
          Apply Filter
        </Button>
      </Stack>
    </Box>
  )
}

export default FiltersSection
