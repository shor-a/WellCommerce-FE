import { BrowseByDressStyleSection } from "./BrowseByDressStyleSection";
import { FooterSection } from "./FooterSection";
import { NewArrivalsSection } from "./NewArrivalsSection";
import { OurHappyCustomersSection } from "./OurHappyCustomersSection";
import { ThemeProvider } from "./ThemeProvider";
import { TopSellingSection } from "./TopSellingSection";
import { Hero } from "./Hero";

const Homepage = () => {
  return (
    <ThemeProvider>
      <Hero />
      <NewArrivalsSection />
      <TopSellingSection />
      <BrowseByDressStyleSection />
      <OurHappyCustomersSection />
      <FooterSection />
    </ThemeProvider>
  );
};

export default Homepage;
