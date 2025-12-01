import { Box, Rating, Stack, Typography } from "@mui/material";

export const ProductCard = ({ product }: { product: any }) => {
  return (
    <Stack spacing={1} sx={{ width: 295 }}>
      <Box
        sx={{
          width: "100%",
          height: 298,
          backgroundColor: "#f0eeed",
          borderRadius: "20px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Box>

      <Typography sx={{ fontFamily: "'Satoshi-Bold', Helvetica", fontWeight: 700, fontSize: 20, lineHeight: "27px" }}>
        {product.name}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center">
        <Rating value={product.rating} precision={0.5} readOnly size="small" sx={{ color: "#FFC633" }} />
        <Typography sx={{ fontFamily: "'Satoshi-Regular', Helvetica", fontWeight: 400, fontSize: 14 }}>
          {" "}
          {product.rating} / {product.ratingCount}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1.25} alignItems="center">
        <Typography sx={{ fontFamily: "'Satoshi-Bold', Helvetica", fontWeight: 700, fontSize: 24 }}>${product.price}</Typography>
        {product.originalPrice && (
          <>
            <Typography
              sx={{
                fontFamily: "'Satoshi-Bold', Helvetica",
                fontWeight: 700,
                fontSize: 24,
                color: "#00000066",
                textDecoration: "line-through",
              }}>
              ${product.originalPrice}
            </Typography>
            {product.discount && (
              <Box sx={{ backgroundColor: "#ff33331a", borderRadius: "62px", padding: "6px 14px" }}>
                <Typography sx={{ fontFamily: "'Satoshi-Medium', Helvetica", fontWeight: 500, fontSize: 12, color: "#ff3333" }}>
                  -{product.discount}%
                </Typography>
              </Box>
            )}
          </>
        )}
      </Stack>
    </Stack>
  );
};
