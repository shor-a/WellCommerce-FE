"use client"

import { Box } from "@mui/material"
import { NavHead } from "@/components/NavHead"
import { Hero } from "@/components/home/Hero"
import { FooterSection } from "@/components/FooterSection"
import { rootContainerSx } from "../../styles/HomePage.styles"
import NavText from "@/components/NavText"

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>
      <FooterSection />
    </>
  )
}
