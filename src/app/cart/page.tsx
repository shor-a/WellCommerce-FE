"use client"

import { Box, Stack } from "@mui/material"
import { FooterSection } from "@/components/FooterSection"
import { NavHead } from "@/components/NavHead"
import YourCartSection from "@/components/cart/YourCartSection"
import OrderSummarySection from "@/components/cart/OrderSummarySection"
import { rootContainerSx } from "../../styles/HomePage.styles"
import NavText from "@/components/NavText"

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>

      <Stack
        direction="row"
        spacing={2.5}
        sx={{
          maxWidth: 1240,
          margin: "0 auto",
          width: "100%",
        }}>
        <YourCartSection />
        <OrderSummarySection />
      </Stack>
      <FooterSection />
    </>
  )
}
