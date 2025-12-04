"use client"

import { Box, Stack } from "@mui/material"
import { FooterSection } from "@/components/FooterSection"
import { NavHead } from "@/components/NavHead"
import { rootContainerSx } from "../../styles/HomePage.styles"
import NavText from "@/components/NavText"
import OrderSummarySection from "@/components/cart/OrderSummarySection"
import YourCartSection from "@/components/cart/YourCartSection"

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>
      <YourCartSection />
      <FooterSection />
    </>
  )
}
