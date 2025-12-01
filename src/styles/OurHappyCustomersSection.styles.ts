import { SxProps, Theme } from "@mui/material";

export const rootSx: SxProps<Theme> = { width: "100%", py: 8, position: "relative" };
export const stackSx: SxProps<Theme> = { spacing: 6, alignItems: "center" } as any;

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

export const starSx: SxProps<Theme> = { color: "#FFC633", fontSize: "22px" };

export const checkIconSx: SxProps<Theme> = { color: "#01AB31", fontSize: "24px" };

export const navButtonsSx: SxProps<Theme> = { position: "absolute", top: "16px", right: "80px" };
