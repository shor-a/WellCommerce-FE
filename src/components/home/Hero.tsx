import { Box, Button, Divider, Stack, Typography } from "@mui/material"
import React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  heroRootSx,
  decoration1Sx,
  decoration2Sx,
  leftStackSx,
  headingSx,
  subTextSx,
  shopButtonSx,
  statsValueSx,
  statsLabelSx,
  brandsBarSx,
  statDividerSx,
} from "../../styles/Hero.styles"

const statistics = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
]

const rectangle2 = "/assets/general/rectangle2.png"
const vector1 = "/assets/general/vector1.png"
const vector2 = "/assets/general/vector2.png"
const vector3 = "/assets/general/vector3.png"
const vector4 = "/assets/general/vector4.png"
const vector5 = "/assets/general/vector5.png"

const brandLogos = [
  { name: "VERSACE", image: vector1 },
  { name: "ZARA", image: vector2 },
  { name: "GUCCI", image: vector3 },
  { name: "PRADA", image: vector4 },
  { name: "Calvin Klein", image: vector5 },
]

export const Hero = () => {
  return (
    <>
      <Box sx={{ ...heroRootSx, backgroundImage: `url(${rectangle2})` }}>
        <Box sx={decoration1Sx}>
          <Image src={vector1} alt="Decoration" fill style={{ objectFit: "contain" }} />
        </Box>

        <Box sx={decoration2Sx}>
          <Image src={vector2} alt="Decoration" fill style={{ objectFit: "contain" }} />
        </Box>

        <Stack spacing={4} sx={leftStackSx}>
          <Typography sx={headingSx}>FIND CLOTHES THAT MATCHES YOUR STYLE</Typography>

          <Typography sx={subTextSx}>
            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to
            your sense of style.
          </Typography>

          <Link href="/category" style={{ textDecoration: "none" }}>
            <Button variant="contained" sx={shopButtonSx}>
              Shop Now
            </Button>
          </Link>

          <Stack direction="row" spacing={4} alignItems="flex-start">
            {statistics.map((stat, index) => (
              <React.Fragment key={index}>
                <Stack spacing={0.5}>
                  <Typography sx={statsValueSx}>{stat.value}</Typography>
                  <Typography sx={statsLabelSx}>{stat.label}</Typography>
                </Stack>
                {index < statistics.length - 1 && <Divider orientation="vertical" flexItem sx={statDividerSx} />}
              </React.Fragment>
            ))}
          </Stack>
        </Stack>
      </Box>

      <Box sx={brandsBarSx}>
        <Stack direction="row" spacing={10} alignItems="center" justifyContent="center" sx={{ width: "1240px" }}>
          {brandLogos.map((brand, index) => (
            <Box
              key={index}
              sx={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative", width: 150, height: 38 }}>
              <Image src={brand.image} alt={brand.name} fill style={{ objectFit: "contain" }} />
            </Box>
          ))}
        </Stack>
      </Box>
    </>
  )
}
