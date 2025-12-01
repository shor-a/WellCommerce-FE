import { SxProps, Theme } from "@mui/material";

export const topBarSx: SxProps<Theme> = {
  width: "100%",
  height: "38px",
  backgroundColor: "#000000",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
};

export const topBarTextSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Regular', Helvetica",
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "normal",
  color: "#ffffff",
};

export const topBarCloseBtnSx: SxProps<Theme> = {
  position: "absolute",
  right: "100px",
  color: "#ffffff",
  width: "20px",
  height: "20px",
};

export const mainNavContainerSx: SxProps<Theme> = {
  width: "1240px",
  margin: "0 auto",
  paddingTop: "24px",
  paddingBottom: "24px",
};

export const brandSx: SxProps<Theme> = {
  fontFamily: "'Integral CF-Bold', Helvetica",
  fontWeight: 700,
  fontSize: "32px",
  lineHeight: "normal",
  color: "#000000",
  cursor: "pointer",
};

export const navItemSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Regular', Helvetica",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "normal",
  color: "#000000",
  cursor: "pointer",
};

export const shopMenuSx: SxProps<Theme> = { cursor: "pointer" };

export const autocompleteSx: SxProps<Theme> = {
  flexGrow: 1,
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#efefef",
    borderRadius: "62px",
    paddingLeft: "16px",
    paddingRight: "16px",
    "& fieldset": { border: "none" },
  },
};

export const searchIconSx: SxProps<Theme> = { width: "24px", height: "24px", marginRight: "12px" };

export const iconButtonSx: SxProps<Theme> = { padding: 0 };
