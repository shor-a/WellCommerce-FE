import { SxProps, Theme } from "@mui/material";

export const sectionContainerSx: SxProps<Theme> = {
  width: "1240px",
  margin: "0 auto",
  paddingTop: "72px",
  paddingBottom: "64px",
};

export const titleSx: SxProps<Theme> = {
  fontFamily: "'Integral CF-Bold', Helvetica",
  fontWeight: 700,
  fontSize: "48px",
  lineHeight: "58px",
  color: "#000000",
  textAlign: "center",
};

export const productsRowSx: SxProps<Theme> = { display: "flex", gap: "20px" };

export const viewAllButtonSx: SxProps<Theme> = {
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
  "&:hover": { border: "1px solid #0000001a", backgroundColor: "transparent" },
};
