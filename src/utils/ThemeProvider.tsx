"use client";

import { CssBaseline, ThemeProvider as MuiThemeProvider } from "@mui/material";
import React from "react";
import { appTheme } from "../styles/theme";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <MuiThemeProvider theme={appTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};
