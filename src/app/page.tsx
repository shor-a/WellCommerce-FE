"use client";

import { Box } from "@mui/material";
import { BrowseByDressStyleSection } from "@/components/home/BrowseByDressStyleSection";
import { NavHead } from "@/components/NavHead";
import { Hero } from "@/components/home/Hero";
import { NewArrivalsSection } from "@/components/NewArrivalsSection";
import { FooterSection } from "@/components/FooterSection";
import { TopSellingSection } from "@/components/TopSellingSection";
import { OurHappyCustomersSection } from "@/components/home/OurHappyCustomersSection";
import { rootContainerSx } from "../styles/HomePage.styles";

export default function Home() {
  return (
    <>
      <Box sx={rootContainerSx}>
        <NavHead />
        <Hero />
        <NewArrivalsSection />
        <TopSellingSection />
      </Box>
      <BrowseByDressStyleSection />
      <OurHappyCustomersSection />
      <FooterSection />
    </>
  );
}
