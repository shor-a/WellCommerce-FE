import { BrowseByDressStyleSection } from "./BrowseByDressStyleSection";
import { FooterSection } from "./FooterSection";
import { NewArrivalsSection } from "./NewArrivalsSection";
import { OurHappyCustomersSection } from "./OurHappyCustomersSection";
import { ThemeProvider } from "./ThemeProvider";
import { TopSellingSection } from "./TopSellingSection";
import { Hero } from "./Hero";
import { NavHead } from "./NavHead";
import { Box } from "@mui/material";

const Homepage = () => {
  return (
    <ThemeProvider>
      <Box
        sx={{
          backgroundColor: "#ffffff",
          width: "100%",
          minWidth: "1440px",
          overflow: "hidden",
        }}>
        <NavHead />
        <Hero />
        <NewArrivalsSection />
        <TopSellingSection />
      </Box>
      <BrowseByDressStyleSection />
      <OurHappyCustomersSection />
      <FooterSection />
    </ThemeProvider>
  );
};

export default Homepage;
