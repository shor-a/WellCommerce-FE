import { Button, Stack, Typography } from "@mui/material";
import { ProductCard } from "../utils/Utilities";
import { sectionContainerSx, titleSx, productsRowSx, viewAllButtonSx } from "../styles/TopSellingSection.styles";

const image11 = "/assets/homepage/image11.png";
const image12 = "/assets/homepage/image12.png";
const image13 = "/assets/homepage/image13.png";
const image14 = "/assets/homepage/image14.png";

const topSellingProducts = [
  { id: 1, image: image11, name: "Vertical Striped Shirt", rating: 5.0, ratingCount: 5, price: 212, originalPrice: 232, discount: 20 },
  { id: 2, image: image12, name: "Courage Graphic T-shirt", rating: 4.0, ratingCount: 5, price: 145 },
  { id: 3, image: image13, name: "Loose Fit Bermuda Shorts", rating: 3.0, ratingCount: 5, price: 80 },
  { id: 4, image: image14, name: "Faded Skinny Jeans", rating: 4.5, ratingCount: 5, price: 210 },
];

export const TopSellingSection = () => {
  return (
    <Stack spacing={7} alignItems="center" sx={sectionContainerSx}>
      <Typography sx={titleSx}>TOP SELLING</Typography>

      <Stack direction="row" spacing={2.5} sx={productsRowSx}>
        {topSellingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Stack>

      <Button variant="outlined" sx={viewAllButtonSx}>
        View All
      </Button>
    </Stack>
  );
};

export default TopSellingSection;
