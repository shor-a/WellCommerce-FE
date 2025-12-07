"use client"

import { Box, Stack } from "@mui/material"
import { useState } from "react"
import { NavHead } from "@/components/NavHead"
import { FooterSection } from "@/components/FooterSection"
import { rootContainerSx } from "../../styles/HomePage.styles"
import NavText from "@/components/NavText"
import FiltersSection from "@/components/category/FiltersSection"
import ProductsSection from "@/components/category/ProductsSection"

export default function Category() {
  const [priceRange, setPriceRange] = useState([50, 250])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedDressStyles, setSelectedDressStyles] = useState<string[]>([])

  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>
      <Stack sx={{ width: "85%", margin: "0 auto", paddingBottom: "24px" }} direction="row" spacing={2.5}>
        <FiltersSection 
          priceRange={priceRange} 
          onPriceChange={setPriceRange}
          selectedCategories={selectedCategories}
          onCategoryChange={setSelectedCategories}
          selectedDressStyles={selectedDressStyles}
          onDressStyleChange={setSelectedDressStyles}
        />
        <ProductsSection 
          priceRange={priceRange}
          selectedCategories={selectedCategories}
          selectedDressStyles={selectedDressStyles}
        />
      </Stack>
      <FooterSection />
    </>
  )
}
