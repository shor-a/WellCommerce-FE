import { SxProps, Theme } from "@mui/material";

export const rootSx: SxProps<Theme> = {
  width: "100%",
  maxWidth: "1441px",
  margin: "0 auto",
  display: "flex",
  justifyContent: "center",
};

export const innerWrapperSx: SxProps<Theme> = {
  width: "1441px",
  height: "589px",
  position: "relative",
};

export const backgroundLayerSx: SxProps<Theme> = {
  position: "absolute",
  top: 0,
  left: "calc(50% - 722px)",
  width: "1441px",
  height: "499px",
  bgcolor: "#efefef",
};

export const dividerSx: SxProps<Theme> = {
  position: "absolute",
  top: "366px",
  left: "calc(50% - 620px)",
  width: "1240px",
};

export const topStackSx: SxProps<Theme> = {
  position: "absolute",
  top: "140px",
  left: "101px",
  width: "1240px",
  justifyContent: "space-between",
};

export const brandTitleSx: SxProps<Theme> = {
  fontFamily: "'Integral CF', Helvetica, sans-serif",
  fontWeight: 700,
  fontSize: "33.5px",
  color: "black",
  lineHeight: "normal",
};

export const descSx: SxProps<Theme> = {
  width: "248px",
  fontFamily: "'Satoshi', Helvetica, sans-serif",
  fontWeight: 400,
  fontSize: "14px",
  color: "rgba(0, 0, 0, 0.6)",
  lineHeight: "22px",
};

export const socialIconLinkSx: SxProps<Theme> = { color: "black", display: "flex" };
export const socialIconSx: SxProps<Theme> = { width: "28px", height: "28px" };

export const sectionTitleSx: SxProps<Theme> = {
  fontFamily: "'Satoshi', Helvetica, sans-serif",
  fontWeight: 500,
  fontSize: "16px",
  color: "black",
  letterSpacing: "3px",
  lineHeight: "18px",
};

export const linkSx: SxProps<Theme> = {
  fontFamily: "'Satoshi', Helvetica, sans-serif",
  fontWeight: 400,
  fontSize: "16px",
  color: "rgba(0, 0, 0, 0.6)",
  lineHeight: "19px",
};

export const paymentImgSx: SxProps<Theme> = {
  height: "30px",
  width: "auto",
  objectFit: "contain",
  bgcolor: "white",
  borderRadius: "5px",
  padding: "5px",
  border: "1px solid rgba(0, 0, 0, 0.1)",
};

export const footerNoteSx: SxProps<Theme> = {
  position: "absolute",
  top: "392px",
  left: "101px",
  fontFamily: "'Satoshi', Helvetica, sans-serif",
  fontWeight: 400,
  fontSize: "14px",
  color: "rgba(0, 0, 0, 0.6)",
  textAlign: "right",
  lineHeight: "normal",
};

export const promoStackSx: SxProps<Theme> = {
  position: "absolute",
  top: 0,
  left: "101px",
  width: "1240px",
  bgcolor: "black",
  borderRadius: "20px",
  padding: "36px 64px",
  justifyContent: "space-between",
  alignItems: "center",
};

export const promoTitleSx: SxProps<Theme> = {
  width: "551px",
  height: "94px",
  fontFamily: "'Integral CF', Helvetica, sans-serif",
  fontWeight: 700,
  fontSize: "40px",
  color: "white",
  lineHeight: "45px",
};

export const inputSx: SxProps<Theme> = {
  width: "349px",
  bgcolor: "white",
  borderRadius: "62px",
  fontFamily: "'Satoshi', Helvetica, sans-serif",
  fontWeight: 400,
  fontSize: "16px",
  "& .MuiOutlinedInput-root": { borderRadius: "62px" },
};

export const subscribeButtonSx: SxProps<Theme> = {
  width: "349px",
  bgcolor: "white",
  color: "black",
  borderRadius: "62px",
  padding: "12px 16px",
  fontFamily: "'Satoshi', Helvetica, sans-serif",
  fontWeight: 500,
  fontSize: "16px",
  textTransform: "none",
  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.9)" },
};

export const innerContentSx: SxProps<Theme> = {
  position: "absolute",
  top: "90px",
  left: "calc(50% - 720px)",
  width: "1443px",
  height: "499px",
};

export const emailIconSx: SxProps<Theme> = {
  color: "rgba(0, 0, 0, 0.4)",
  mr: 1.5,
};

export const promoInputSx: SxProps<Theme> = {
  width: "349px",
  "& .MuiOutlinedInput-root": { borderRadius: "62px" },
};

export const paymentStackSx: SxProps<Theme> = {
  position: "absolute",
  top: "382px",
  left: "1051px",
  width: "299px",
  height: "48px",
  alignItems: "center",
};
