import { Button, Divider, Stack, Typography } from "@mui/material";
import { ProductCard } from "../utils/Utilities";
import { sectionContainerSx, titleSx, productsRowSx, viewAllButtonSx } from "../styles/NewArrivalsSection.styles";

const image7 = "/assets/homepage/image7.png";
const image8 = "/assets/homepage/image8.png";
const image9 = "/assets/homepage/image9.png";
const image10 = "/assets/homepage/image10.png";

const newArrivalsProducts = [
  { id: 1, image: image7, name: "T-shirt with Tape Details", rating: 4.5, ratingCount: 5, price: 120 },
  {
    id: 2,
    image: image8,
    name: "Skinny Fit Jeans",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  { id: 3, image: image9, name: "Checkered Shirt", rating: 4.5, ratingCount: 5, price: 180 },
  { id: 4, image: image10, name: "Sleeve Striped T-shirt", rating: 4.5, ratingCount: 5, price: 130, originalPrice: 160, discount: 30 },
];

export const NewArrivalsSection = () => {
  return (
    <>
      <Stack spacing={7} alignItems="center" sx={sectionContainerSx}>
        <Typography sx={titleSx}>NEW ARRIVALS</Typography>

        <Stack direction="row" spacing={2.5} sx={productsRowSx}>
          {newArrivalsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Stack>

        <Button variant="outlined" sx={viewAllButtonSx}>
          View All
        </Button>
      </Stack>

      <Divider sx={{ width: "1240px", margin: "0 auto", borderColor: "#0000001a" }} />
    </>
  );
};
