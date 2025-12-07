import { Box } from "@mui/material"
import { NavHead } from "@/components/NavHead"
import { FooterSection } from "@/components/FooterSection"
import { rootContainerSx } from "../../../styles/HomePage.styles"
import NavText from "@/components/NavText"
import ShowProducts from "@/components/ShowProducts"
import { collectionsProduct } from "@/constants/ConstData"
import ProductSection from "@/components/product/DetailProduct"
import ReviewSummarySection from "@/components/product/ReviewSummarySection"

export default async function Product({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params

  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <NavText />
      </Box>

      <ProductSection productId={productId} />

      <ReviewSummarySection />

      <ShowProducts title="YOU MIGHT ALSO LIKE" productList={collectionsProduct.slice(9, 12)} />

      <FooterSection />
    </>
  )
}
