import { SxProps, Theme } from "@mui/material";

export const sectionContainerSx: SxProps<Theme> = {
  width: "1240px",
  margin: "0 auto",
  paddingTop: "72px",
  paddingBottom: "64px",
};

export const titleSx: SxProps<Theme> = (theme: Theme) => ({
  fontFamily: "'Integral CF-Bold', Helvetica",
  fontWeight: 700,
  fontSize: "48px",
  lineHeight: "58px",
  color: theme.palette.primary.main,
  textAlign: "center",
});

export const productsRowSx: SxProps<Theme> = { display: "flex", gap: "20px" };

export const viewAllButtonSx: SxProps<Theme> = (theme: Theme) => ({
  width: "218px",
  height: "52px",
  borderRadius: "62px",
  border: `1px solid ${theme.palette.grey[200]}`,
  padding: "16px 54px",
  fontFamily: "'Satoshi-Medium', Helvetica",
  fontWeight: 500,
  fontSize: "16px",
  color: theme.palette.primary.main,
  textTransform: "none",
  "&:hover": { border: `1px solid ${theme.palette.grey[200]}`, backgroundColor: "transparent" },
});

export const dividerSx: SxProps<Theme> = (theme: Theme) => ({
  width: "1240px",
  margin: "0 auto",
  borderColor: theme.palette.grey[200],
});
