import { SxProps, Theme } from "@mui/material";

export const rootSx: SxProps<Theme> = { width: "100%", py: 8, position: "relative" };
export const titleSx: SxProps<Theme> = {
  fontWeight: 700,
  fontSize: "48px",
  textAlign: "center",
  fontFamily: "Integral CF, sans-serif",
};

export const reviewsContainerSx: SxProps<Theme> = { position: "relative", width: "100%", overflow: "hidden" };

export const reviewsRowSx: SxProps<Theme> = { px: 10, justifyContent: "center" };

export const reviewPaperSx: SxProps<Theme> = {
  width: "400px",
  minWidth: "400px",
  p: 4,
  border: "1px solid rgba(0, 0, 0, 0.1)",
  borderRadius: "20px",
};

export const blurredSx: SxProps<Theme> = { filter: "blur(2px)" };

// Typography for reviewer name
export const nameSx: SxProps<Theme> = {
  fontWeight: 700,
  fontSize: "20px",
  fontFamily: "Satoshi, sans-serif",
};

// Typography for the review body text
export const reviewTextSx: SxProps<Theme> = {
  color: "rgba(0, 0, 0, 0.6)",
  fontSize: "16px",
  lineHeight: "22px",
  fontFamily: "Satoshi, sans-serif",
};

// Reusable nav button box for the left/right arrows
export const navButtonBoxSx: SxProps<Theme> = {
  width: "24px",
  height: "24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

export const navButtonIconSx: SxProps<Theme> = { fontSize: "16px", color: "#000" };

export const starSx: SxProps<Theme> = { color: "#FFC633", fontSize: "22px" };

export const checkIconSx: SxProps<Theme> = { color: "#01AB31", fontSize: "24px" };

export const navButtonsSx: SxProps<Theme> = { position: "absolute", top: "16px", right: "80px" };
