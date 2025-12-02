"use client"

import { Box } from "@mui/material"
import { NavHead } from "@/components/NavHead"
import { Hero } from "@/components/home/Hero"
import { FooterSection } from "@/components/FooterSection"
import { rootContainerSx } from "../../styles/HomePage.styles"

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <Hero />
      </Box>
      <FooterSection />
    </>
  )
}
