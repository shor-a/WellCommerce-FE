"use client"

import { Box } from "@mui/material"
import { BrowseByDressStyleSection } from "@/components/home/BrowseByDressStyleSection"
import { NavHead } from "@/components/NavHead"
import { Hero } from "@/components/home/Hero"
import { FooterSection } from "@/components/FooterSection"
import { ShowProducts } from "@/components/ShowProducts"
import { OurHappyCustomersSection } from "@/components/home/OurHappyCustomersSection"
import { collectionsProduct } from "@/constants/ConstData"
import { rootContainerSx } from "../styles/HomePage.styles"

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <Hero />
        <ShowProducts title={"NEW ARRIVALS"} productList={collectionsProduct.slice(0, 4)} />
        <ShowProducts title={"TOP SELLING"} productList={collectionsProduct.slice(4, 8)} />
      </Box>
      <BrowseByDressStyleSection />
      <OurHappyCustomersSection />
      <FooterSection />
    </>
  )
}
