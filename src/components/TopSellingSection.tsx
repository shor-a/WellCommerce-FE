import { Button, Stack, Typography } from "@mui/material";
import { ProductCard } from "./Utilities";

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

export const TopSellingSection = (): JSX.Element => {
  return (
    <Stack
      spacing={7}
      alignItems="center"
      sx={{
        width: "1240px",
        margin: "0 auto",
        paddingTop: "64px",
        paddingBottom: "64px",
      }}>
      <Typography
        sx={{
          fontFamily: "'Integral CF-Bold', Helvetica",
          fontWeight: 700,
          fontSize: "48px",
          lineHeight: "58px",
          color: "#000000",
          textAlign: "center",
        }}>
        TOP SELLING
      </Typography>

      <Stack direction="row" spacing={2.5}>
        {topSellingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Stack>

      <Button
        variant="outlined"
        sx={{
          width: "218px",
          height: "52px",
          borderRadius: "62px",
          border: "1px solid #0000001a",
          padding: "16px 54px",
          fontFamily: "'Satoshi-Medium', Helvetica",
          fontWeight: 500,
          fontSize: "16px",
          color: "#000000",
          textTransform: "none",
          "&:hover": {
            border: "1px solid #0000001a",
            backgroundColor: "transparent",
          },
        }}>
        View All
      </Button>
    </Stack>
  );
};

export default TopSellingSection;
