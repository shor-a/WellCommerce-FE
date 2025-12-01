import { CssBaseline, ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material";
import React from "react";

const appTheme = createTheme({
  palette: {
    primary: {
      main: "#000000",
    },
    secondary: {
      main: "#EFEFEF",
    },
    error: {
      main: "#FF3333",
    },
    background: {
      default: "#FFFFFF",
      paper: "#F0EEED",
    },
    text: {
      primary: "#000000",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.4)",
    },
    grey: {
      50: "#EFEFEF",
      100: "#F0EEED",
      200: "rgba(0, 0, 0, 0.1)",
      300: "rgba(0, 0, 0, 0.4)",
      400: "rgba(0, 0, 0, 0.6)",
      500: "rgba(0, 0, 0, 0.66)",
    },
    success: {
      main: "#000000",
    },
    warning: {
      main: "#FF3333",
    },
  },
  typography: {
    fontFamily: "'Satoshi-Regular', 'Integral CF', Helvetica, Arial, sans-serif",
    h1: {
      fontFamily: "'Integral CF-Bold', Helvetica",
      fontSize: "64px",
      fontWeight: 700,
      lineHeight: "64px",
      letterSpacing: "0px",
    },
    h2: {
      fontFamily: "'Integral CF-Bold', Helvetica",
      fontSize: "48px",
      fontWeight: 700,
      lineHeight: "58px",
      letterSpacing: "0px",
    },
    h3: {
      fontFamily: "'Integral CF-Bold', Helvetica",
      fontSize: "40px",
      fontWeight: 700,
      lineHeight: "45px",
      letterSpacing: "0px",
    },
    h4: {
      fontFamily: "'Satoshi-Bold', Helvetica",
      fontSize: "36px",
      fontWeight: 700,
      lineHeight: "49px",
      letterSpacing: "0px",
    },
    h5: {
      fontFamily: "'Integral CF-Bold', Helvetica",
      fontSize: "33.5px",
      fontWeight: 700,
      lineHeight: "normal",
      letterSpacing: "0px",
    },
    h6: {
      fontFamily: "'Integral CF-Bold', Helvetica",
      fontSize: "32px",
      fontWeight: 700,
      lineHeight: "normal",
      letterSpacing: "0px",
    },
    subtitle1: {
      fontFamily: "'Satoshi-Bold', Helvetica",
      fontSize: "24px",
      fontWeight: 700,
      lineHeight: "32px",
      letterSpacing: "0px",
    },
    subtitle2: {
      fontFamily: "'Satoshi-Bold', Helvetica",
      fontSize: "20px",
      fontWeight: 700,
      lineHeight: "27px",
      letterSpacing: "0px",
    },
    body1: {
      fontFamily: "'Satoshi-Regular', Helvetica",
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: "22px",
      letterSpacing: "0px",
    },
    body2: {
      fontFamily: "'Satoshi-Regular', Helvetica",
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: "22px",
      letterSpacing: "0px",
    },
    button: {
      fontFamily: "'Satoshi-Medium', Helvetica",
      fontSize: "16px",
      fontWeight: 500,
      lineHeight: "normal",
      letterSpacing: "0px",
      textTransform: "none",
    },
    caption: {
      fontFamily: "'Satoshi-Medium', Helvetica",
      fontSize: "12px",
      fontWeight: 500,
      lineHeight: "normal",
      letterSpacing: "0px",
    },
    overline: {
      fontFamily: "'Satoshi-Medium', Helvetica",
      fontSize: "16px",
      fontWeight: 500,
      lineHeight: "18px",
      letterSpacing: "3px",
      textTransform: "uppercase",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "62px",
          padding: "16px 54px",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body1,
        }),
        head: ({ theme }) => ({
          ...theme.typography.subtitle2,
        }),
        body: ({ theme }) => ({
          ...theme.typography.body1,
        }),
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: ({ theme }) => ({
          ...theme.typography.subtitle2,
        }),
        secondary: ({ theme }) => ({
          ...theme.typography.body1,
        }),
      },
    },
  },
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <MuiThemeProvider theme={appTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};
