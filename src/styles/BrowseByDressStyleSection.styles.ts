import { SxProps, Theme } from "@mui/material";

export const containerSx: SxProps<Theme> = {
  width: "1239px",
  height: "866px",
  backgroundColor: "#efefef",
  borderRadius: "40px",
  margin: "0 auto",
  overflow: "hidden",
  position: "relative",
};

export const titleSx: SxProps<Theme> = {
  position: "absolute",
  top: "70px",
  left: "50%",
  transform: "translateX(-50%)",
  fontFamily: "'Integral CF', Helvetica, Arial, sans-serif",
  fontWeight: 700,
  fontSize: "48px",
  color: "#000000",
  textAlign: "center",
  letterSpacing: 0,
  lineHeight: "normal",
  textTransform: "uppercase",
};

export const cardBaseSx: SxProps<Theme> = {
  backgroundColor: "#ffffff",
  borderRadius: "20px",
  overflow: "hidden",
  position: "absolute",
};

export const cardTitleSx: SxProps<Theme> = {
  position: "absolute",
  top: "25px",
  left: "36px",
  fontFamily: "'Satoshi', Helvetica, Arial, sans-serif",
  fontWeight: 700,
  fontSize: "36px",
  color: "#000000",
  letterSpacing: 0,
  lineHeight: "normal",
};

export const imageBaseSx: SxProps<Theme> = {
  position: "absolute",
  left: 0,
  top: 0,
  objectFit: "cover",
};
