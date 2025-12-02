"use client"

import { Box, Stack } from "@mui/material"
import { NavHead } from "@/components/NavHead"
import { FooterSection } from "@/components/FooterSection"
import { rootContainerSx } from "../../styles/HomePage.styles"
import NavText from "@/components/NavText"
import FiltersSection from "@/components/category/FiltersSection"
import ProductsSection from "@/components/category/ProductsSection"

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>
      <Stack direction="row" spacing={2.5} sx={{ width: "100%", maxWidth: 1241 }}>
        <FiltersSection />
        <ProductsSection />
      </Stack>
      <FooterSection />
    </>
  )
}
