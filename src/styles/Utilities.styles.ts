import { SxProps, Theme } from "@mui/material";

export const productCardWidth = 295;

export const imageBoxSx: SxProps<Theme> = {
  width: "100%",
  height: 298,
  backgroundColor: "#f0eeed",
  borderRadius: "20px",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  // needed for next/image with `fill`
  position: "relative",
};

export const productTitleSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Bold', Helvetica",
  fontWeight: 700,
  fontSize: 20,
  lineHeight: "27px",
};

export const ratingTextSx: SxProps<Theme> = { fontFamily: "'Satoshi-Regular', Helvetica", fontWeight: 400, fontSize: 14 };

export const priceSx: SxProps<Theme> = { fontFamily: "'Satoshi-Bold', Helvetica", fontWeight: 700, fontSize: 24 };

export const originalPriceSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Bold', Helvetica",
  fontWeight: 700,
  fontSize: 24,
  color: "#00000066",
  textDecoration: "line-through",
};

export const discountBadgeSx: SxProps<Theme> = { backgroundColor: "#ff33331a", borderRadius: "62px", padding: "6px 14px" };
