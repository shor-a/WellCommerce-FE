import { SxProps, Theme } from "@mui/material";

export const heroRootSx: SxProps<Theme> = {
  width: "100%",
  height: "663px",
  position: "relative",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export const decoration1Sx: SxProps<Theme> = { position: "absolute", top: "103px", right: "104px", width: "104px", height: "104px" };
export const decoration2Sx: SxProps<Theme> = { position: "absolute", top: "296px", left: "750px", width: "56px", height: "56px" };

export const leftStackSx: SxProps<Theme> = { position: "absolute", top: "103px", left: "100px", width: "577px" };

export const headingSx: SxProps<Theme> = {
  fontFamily: "'Integral CF-Bold', Helvetica",
  fontWeight: 700,
  fontSize: "64px",
  lineHeight: "64px",
  color: "#000000",
};

export const subTextSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Regular', Helvetica",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "22px",
  color: "#00000099",
  width: "545px",
};

export const shopButtonSx: SxProps<Theme> = {
  width: "210px",
  height: "52px",
  backgroundColor: "#000000",
  borderRadius: "62px",
  padding: "16px 54px",
  fontFamily: "'Satoshi-Medium', Helvetica",
  fontWeight: 500,
  fontSize: "16px",
  color: "#ffffff",
  textTransform: "none",
  "&:hover": { backgroundColor: "#000000" },
};

export const statsValueSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Bold', Helvetica",
  fontWeight: 700,
  fontSize: "40px",
  lineHeight: "normal",
  color: "#000000",
};

export const statsLabelSx: SxProps<Theme> = {
  fontFamily: "'Satoshi-Regular', Helvetica",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "22px",
  color: "#00000099",
  whiteSpace: "nowrap",
};

export const brandsBarSx: SxProps<Theme> = {
  width: "100%",
  height: "122px",
  backgroundColor: "#000000",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const decorationImgStyle = {
  width: "100%",
  height: "100%",
};

export const brandImgStyle = {
  maxHeight: "38px",
  objectFit: "contain" as const,
};

export const statDividerSx: SxProps<Theme> = {
  borderColor: "#0000001a",
};
