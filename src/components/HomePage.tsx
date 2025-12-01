import { BrowseByDressStyleSection } from "./BrowseByDressStyleSection";
import { FooterSection } from "./FooterSection";
import { NewArrivalsSection } from "./NewArrivalsSection";
import { OurHappyCustomersSection } from "./OurHappyCustomersSection";
import { ThemeProvider } from "../utils/ThemeProvider";
import { TopSellingSection } from "./TopSellingSection";
import { Hero } from "./Hero";
import { NavHead } from "./NavHead";
import { Box } from "@mui/material";
import { rootContainerSx } from "../styles/HomePage.styles";

const Homepage = () => {
  return (
    <ThemeProvider>
      <Box sx={rootContainerSx}>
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
