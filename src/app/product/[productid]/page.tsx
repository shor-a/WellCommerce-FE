"use client"

import { Box } from "@mui/material"
import { NavHead } from "@/components/NavHead"
import { FooterSection } from "@/components/FooterSection"
import { rootContainerSx } from "../../../styles/HomePage.styles"
import NavText from "@/components/NavText"
import ShowProducts from "@/components/ShowProducts"
import { collectionsProduct } from "@/constants/ConstData"
import ProductSection from "@/components/product/ProductSection"
import ReviewSummarySection from "@/components/product/ReviewSummarySection"

export default function Category() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>
      <ProductSection />
      <ReviewSummarySection />
      <ShowProducts title={"YOU MIGHT ALSO LIKE"} productList={collectionsProduct.slice(9, 12)} />
      <FooterSection />
    </>
  )
}
