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
      {/* <Stack sx={{ width: "85%", margin: "0 auto", paddingBottom: "24px" }} direction="row" spacing={2.5}> */}
      <YourCartSection />
      {/* </Stack> */}
      <FooterSection />
    </>
  )
}
