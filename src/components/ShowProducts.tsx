import { sectionContainerSx, titleSx, productsRowSx, viewAllButtonSx } from "../styles/TopSellingSection.styles"
import { PropsProductsTitle, Product } from "@/constants/ConstData"
import { Button, Box, Rating, Stack, Typography } from "@mui/material"
import Image from "next/image"
import Link from "next/link"
import {
  productCardWidth,
  imageBoxSx,
  productTitleSx,
  ratingTextSx,
  priceSx,
  originalPriceSx,
  discountBadgeSx,
} from "../styles/Utilities.styles"

export const ShowProducts = ({ title, productList }: PropsProductsTitle) => {
  return (
    <Stack spacing={7} alignItems="center" sx={sectionContainerSx}>
      <Typography sx={titleSx}>{title}</Typography>

      <Stack direction="row" spacing={2.5} sx={productsRowSx}>
        {productList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Stack>

      <Link href="/category" style={{ textDecoration: "none" }}>
        <Button variant="outlined" sx={viewAllButtonSx}>
          View All
        </Button>
      </Link>
    </Stack>
  )
}

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link href={"/product/" + product.id} style={{ textDecoration: "none", color: "inherit" }}>
      <Stack spacing={1} sx={{ width: productCardWidth, cursor: "pointer" }}>
        <Box sx={imageBoxSx}>
          <Image src={product.image} alt={product.name} fill style={{ objectFit: "cover" }} />
        </Box>

        <Typography sx={productTitleSx}>{product.name}</Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Rating value={product.rating} precision={0.5} readOnly size="small" sx={{ color: "#FFC633" }} />
          <Typography sx={ratingTextSx}>
            {product.rating} / {product.ratingCount}
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1.25} alignItems="center">
          <Typography sx={priceSx}>${product.price}</Typography>
          {product.originalPrice && (
            <>
              <Typography sx={originalPriceSx}>${product.originalPrice}</Typography>
              {product.discount && (
                <Box sx={discountBadgeSx}>
                  <Typography sx={{ fontFamily: "'Satoshi-Medium', Helvetica", fontWeight: 500, fontSize: 12, color: "#ff3333" }}>
                    -{product.discount}%
                  </Typography>
                </Box>
              )}
            </>
          )}
        </Stack>
      </Stack>
    </Link>
  )
}

export default ShowProducts
