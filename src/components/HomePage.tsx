import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import rectangle2 from "@mui/icons-material/Star";
import star12 from "@mui/icons-material/Star";
import star13 from "@mui/icons-material/Star";
import star14 from "@mui/icons-material/Star";
import star15 from "@mui/icons-material/Star";
import star16 from "@mui/icons-material/Star";
import star17 from "@mui/icons-material/Star";
import star18 from "@mui/icons-material/Star";
import star1 from "@mui/icons-material/Star";
import star22 from "@mui/icons-material/Star";
import star23 from "@mui/icons-material/Star";
import star24 from "@mui/icons-material/Star";
import star25 from "@mui/icons-material/Star";
import star26 from "@mui/icons-material/Star";
import star27 from "@mui/icons-material/Star";
import star28 from "@mui/icons-material/Star";
import star2 from "@mui/icons-material/Star";
import star32 from "@mui/icons-material/Star";
import star33 from "@mui/icons-material/Star";
import star34 from "@mui/icons-material/Star";
import star35 from "@mui/icons-material/Star";
import star36 from "@mui/icons-material/Star";
import star37 from "@mui/icons-material/Star";
import star38 from "@mui/icons-material/Star";
import star3 from "@mui/icons-material/Star";
import star42 from "@mui/icons-material/Star";
import star43 from "@mui/icons-material/Star";
import star44 from "@mui/icons-material/Star";
import star45 from "@mui/icons-material/Star";
import star46 from "@mui/icons-material/Star";
import star4 from "@mui/icons-material/Star";
import star52 from "@mui/icons-material/Star";
import star53 from "@mui/icons-material/Star";
import star54 from "@mui/icons-material/Star";
import star55 from "@mui/icons-material/Star";
import star56 from "@mui/icons-material/Star";
import star5 from "@mui/icons-material/Star";
import vector6 from "@mui/icons-material/Star";
import vector7 from "@mui/icons-material/Star";
import vector5 from "@mui/icons-material/Star";
import vector10 from "@mui/icons-material/Star";
import vector11 from "@mui/icons-material/Star";
import { Autocomplete, Box, Button, Divider, IconButton, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import { BrowseByDressStyleSection } from "./BrowseByDressStyleSection";
import { FooterSection } from "./FooterSection";
import { NewArrivalsSection } from "./NewArrivalsSection";
import { OurHappyCustomersSection } from "./OurHappyCustomersSection";
import { StayUpdatedSection } from "./StayUpdatedSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ThemeProvider } from "./ThemeProvider";
import { TopSellingSection } from "./TopSellingSection";

const image7 = "/assets/homepage/image7.png";
const image82 = "/assets/homepage/image7.png";
const image8 = "/assets/homepage/image7.png";
const image92 = "/assets/homepage/image7.png";
const image9 = "/assets/homepage/image7.png";
const image102 = "/assets/homepage/image7.png";
const image10 = "/assets/homepage/image7.png";
const image1 = "/assets/homepage/image7.png";

const newArrivalsProducts = [
  {
    id: 1,
    image: image7,
    name: "T-shirt with Tape Details",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
    stars: [star1, star2, star3, star4, star5],
  },
  {
    id: 2,
    image: image8,
    name: "Skinny Fit Jeans",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
    stars: [star12, star22, star32, star52],
  },
  {
    id: 3,
    image: image9,
    name: "Checkered Shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
    stars: [star13, star23, star33, star42, star53],
  },
  {
    id: 4,
    image: image10,
    name: "Sleeve Striped T-shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
    stars: [star14, star24, star34, star43, star54],
  },
];

const topSellingProducts = [
  {
    id: 1,
    image: image1,
    name: "Vertical Striped Shirt",
    rating: 5.0,
    ratingCount: 5,
    price: 212,
    originalPrice: 232,
    discount: 20,
    stars: [star15, star25, star35, star44, star56],
  },
  {
    id: 2,
    image: image82,
    name: "Courage Graphic T-shirt",
    rating: 4.0,
    ratingCount: 5,
    price: 145,
    stars: [star16, star26, star36, star45],
  },
  {
    id: 3,
    image: image92,
    name: "Loose Fit Bermuda Shorts",
    rating: 3.0,
    ratingCount: 5,
    price: 80,
    stars: [star17, star27, star37],
  },
  {
    id: 4,
    image: image102,
    name: "Faded Skinny Jeans",
    rating: 4.5,
    ratingCount: 5,
    price: 210,
    stars: [star18, star28, star38, star46, star55],
  },
];

const statistics = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

const navigationItems = ["Shop", "On Sale", "New Arrivals", "Brands"];

const brandLogos = [
  { name: "VERSACE", image: vector6 },
  { name: "ZARA", image: vector7 },
  { name: "GUCCI", image: vector10 },
  { name: "PRADA", image: vector11 },
  { name: "Calvin Klein", image: vector5 },
];

const ProductCard = ({ product, showViewAll = false }: any) => {
  return (
    <Stack spacing={1}>
      <Box
        sx={{
          width: "295px",
          height: "298px",
          backgroundColor: "#f0eeed",
          borderRadius: "20px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>

      <Typography
        sx={{
          fontFamily: "'Satoshi-Bold', Helvetica",
          fontWeight: 700,
          fontSize: "20px",
          lineHeight: "27px",
          color: "#000000",
        }}>
        {product.name}
      </Typography>

      <Stack direction="row" spacing={1.625} alignItems="center">
        <Stack direction="row" spacing={0.66} alignItems="center">
          {product.stars.map((star: string, index: number) => {
            // If the star is a string (image path), render an <img>.
            if (typeof star === "string") {
              const isSmall = star.includes("star-5");
              return (
                <img
                  key={index}
                  src={star}
                  alt="Star"
                  style={{
                    width: isSmall ? "8.79px" : "17.58px",
                    height: "16.72px",
                  }}
                />
              );
            }

            // Otherwise assume it's a React component (icon) and render it.
            const Icon = star as React.ElementType;
            return <Icon key={index} style={{ width: "17.58px", height: "16.72px" }} />;
          })}
        </Stack>
        <Typography
          sx={{
            fontFamily: "'Satoshi-Regular', Helvetica",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "normal",
          }}>
          <span style={{ color: "#000000" }}>{product.rating}/</span>
          <span style={{ color: "#00000099" }}>{product.ratingCount}</span>
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1.25} alignItems="center">
        <Typography
          sx={{
            fontFamily: "'Satoshi-Bold', Helvetica",
            fontWeight: 700,
            fontSize: "24px",
            lineHeight: "32px",
            color: "#000000",
          }}>
          ${product.price}
        </Typography>
        {product.originalPrice && (
          <>
            <Typography
              sx={{
                fontFamily: "'Satoshi-Bold', Helvetica",
                fontWeight: 700,
                fontSize: "24px",
                lineHeight: "32px",
                color: "#00000066",
                textDecoration: "line-through",
              }}>
              ${product.originalPrice}
            </Typography>
            <Box
              sx={{
                backgroundColor: "#ff33331a",
                borderRadius: "62px",
                padding: "6px 14px",
              }}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi-Medium', Helvetica",
                  fontWeight: 500,
                  fontSize: "12px",
                  lineHeight: "normal",
                  color: "#ff3333",
                }}>
                -{product.discount}%
              </Typography>
            </Box>
          </>
        )}
      </Stack>
    </Stack>
  );
};

const Homepage = (): JSX.Element => {
  return (
    <ThemeProvider>
      <Box
        sx={{
          backgroundColor: "#ffffff",
          width: "100%",
          minWidth: "1440px",
          overflow: "hidden",
        }}>
        <Box
          sx={{
            width: "100%",
            height: "38px",
            backgroundColor: "#000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}>
          <Typography
            sx={{
              fontFamily: "'Satoshi-Regular', Helvetica",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "normal",
              color: "#ffffff",
            }}>
            Sign up and get 20% off to your first order.{" "}
            <span
              style={{
                fontFamily: "'Satoshi-Medium', Helvetica",
                fontWeight: 500,
                textDecoration: "underline",
                cursor: "pointer",
              }}>
              Sign Up Now
            </span>
          </Typography>
          <IconButton
            sx={{
              position: "absolute",
              right: "100px",
              color: "#ffffff",
              width: "20px",
              height: "20px",
            }}>
            <CloseIcon sx={{ width: "13.13px", height: "13.13px" }} />
          </IconButton>
        </Box>

        <Stack
          direction="row"
          spacing={5}
          alignItems="center"
          sx={{
            width: "1240px",
            margin: "0 auto",
            paddingTop: "24px",
            paddingBottom: "24px",
          }}>
          <Typography
            sx={{
              fontFamily: "'Integral CF-Bold', Helvetica",
              fontWeight: 700,
              fontSize: "32px",
              lineHeight: "normal",
              color: "#000000",
              cursor: "pointer",
            }}>
            SHOP.CO
          </Typography>

          <Stack direction="row" spacing={3} alignItems="center">
            <Stack direction="row" spacing={0.5} alignItems="center" sx={{ cursor: "pointer" }}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi-Regular', Helvetica",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "normal",
                  color: "#000000",
                }}>
                Shop
              </Typography>
              <KeyboardArrowDownIcon sx={{ width: "16px", height: "16px" }} />
            </Stack>
            {navigationItems.slice(1).map((item) => (
              <Typography
                key={item}
                sx={{
                  fontFamily: "'Satoshi-Regular', Helvetica",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "normal",
                  color: "#000000",
                  cursor: "pointer",
                }}>
                {item}
              </Typography>
            ))}
          </Stack>

          <Autocomplete
            options={[]}
            sx={{
              flexGrow: 1,
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#efefef",
                borderRadius: "62px",
                paddingLeft: "16px",
                paddingRight: "16px",
                "& fieldset": {
                  border: "none",
                },
              },
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Search for products..."
                InputProps={{
                  ...params.InputProps,
                  startAdornment: (
                    <SearchIcon
                      sx={{
                        width: "24px",
                        height: "24px",
                        marginRight: "12px",
                      }}
                    />
                  ),
                }}
                sx={{
                  "& .MuiInputBase-input::placeholder": {
                    fontFamily: "'Satoshi-Regular', Helvetica",
                    fontWeight: 400,
                    fontSize: "16px",
                    color: "#00000066",
                    opacity: 1,
                  },
                }}
              />
            )}
          />

          <Stack direction="row" spacing={1.75} alignItems="center">
            <IconButton sx={{ padding: 0 }}>
              <SearchIcon sx={{ width: "24px", height: "24px" }} />
            </IconButton>
            <IconButton sx={{ padding: 0 }}>
              <ShoppingCartIcon sx={{ width: "24px", height: "24px" }} />
            </IconButton>
            <IconButton sx={{ padding: 0 }}>
              <AccountCircleIcon sx={{ width: "24px", height: "24px" }} />
            </IconButton>
          </Stack>
        </Stack>

        <Box
          sx={{
            width: "100%",
            height: "663px",
            position: "relative",
            backgroundImage: `url(${rectangle2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}>
          <Box
            sx={{
              position: "absolute",
              top: "103px",
              right: "104px",
              width: "104px",
              height: "104px",
            }}>
            <img src={vector6} alt="Decoration" style={{ width: "100%", height: "100%" }} />
          </Box>

          <Box
            sx={{
              position: "absolute",
              top: "296px",
              left: "750px",
              width: "56px",
              height: "1px",
            }}>
            <img src={vector7} alt="Decoration" style={{ width: "100%", height: "100%" }} />
          </Box>

          <Stack
            spacing={4}
            sx={{
              position: "absolute",
              top: "103px",
              left: "100px",
              width: "577px",
            }}>
            <Typography
              sx={{
                fontFamily: "'Integral CF-Bold', Helvetica",
                fontWeight: 700,
                fontSize: "64px",
                lineHeight: "64px",
                color: "#000000",
              }}>
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Satoshi-Regular', Helvetica",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "22px",
                color: "#00000099",
                width: "545px",
              }}>
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to
              your sense of style.
            </Typography>

            <Button
              variant="contained"
              sx={{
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
                "&:hover": {
                  backgroundColor: "#000000",
                },
              }}>
              Shop Now
            </Button>

            <Stack direction="row" spacing={4} alignItems="flex-start">
              {statistics.map((stat, index) => (
                <React.Fragment key={index}>
                  <Stack spacing={0.5}>
                    <Typography
                      sx={{
                        fontFamily: "'Satoshi-Bold', Helvetica",
                        fontWeight: 700,
                        fontSize: "40px",
                        lineHeight: "normal",
                        color: "#000000",
                      }}>
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Satoshi-Regular', Helvetica",
                        fontWeight: 400,
                        fontSize: "16px",
                        lineHeight: "22px",
                        color: "#00000099",
                        whiteSpace: "nowrap",
                      }}>
                      {stat.label}
                    </Typography>
                  </Stack>
                  {index < statistics.length - 1 && <Divider orientation="vertical" flexItem sx={{ borderColor: "#0000001a" }} />}
                </React.Fragment>
              ))}
            </Stack>
          </Stack>
        </Box>

        <Box
          sx={{
            width: "100%",
            height: "122px",
            backgroundColor: "#000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Stack direction="row" spacing={10} alignItems="center" justifyContent="center" sx={{ width: "1240px" }}>
            {brandLogos.map((brand, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <img
                  src={brand.image}
                  alt={brand.name}
                  style={{
                    maxHeight: "38px",
                    objectFit: "contain",
                  }}
                />
              </Box>
            ))}
          </Stack>
        </Box>

        <Stack
          spacing={7}
          alignItems="center"
          sx={{
            width: "1240px",
            margin: "0 auto",
            paddingTop: "72px",
            paddingBottom: "64px",
          }}>
          <Typography
            sx={{
              fontFamily: "'Integral CF-Bold', Helvetica",
              fontWeight: 700,
              fontSize: "48px",
              lineHeight: "58px",
              color: "#000000",
              textAlign: "center",
            }}>
            NEW ARRIVALS
          </Typography>

          <Stack direction="row" spacing={2.5}>
            {newArrivalsProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Stack>

          <Button
            variant="outlined"
            sx={{
              width: "218px",
              height: "52px",
              borderRadius: "62px",
              border: "1px solid #0000001a",
              padding: "16px 54px",
              fontFamily: "'Satoshi-Medium', Helvetica",
              fontWeight: 500,
              fontSize: "16px",
              color: "#000000",
              textTransform: "none",
              "&:hover": {
                border: "1px solid #0000001a",
                backgroundColor: "transparent",
              },
            }}>
            View All
          </Button>
        </Stack>

        <Divider
          sx={{
            width: "1240px",
            margin: "0 auto",
            borderColor: "#0000001a",
          }}
        />

        <Stack
          spacing={7}
          alignItems="center"
          sx={{
            width: "1240px",
            margin: "0 auto",
            paddingTop: "64px",
            paddingBottom: "64px",
          }}>
          <Typography
            sx={{
              fontFamily: "'Integral CF-Bold', Helvetica",
              fontWeight: 700,
              fontSize: "48px",
              lineHeight: "58px",
              color: "#000000",
              textAlign: "center",
            }}>
            TOP SELLING
          </Typography>

          <Stack direction="row" spacing={2.5}>
            {topSellingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Stack>

          <Button
            variant="outlined"
            sx={{
              width: "218px",
              height: "52px",
              borderRadius: "62px",
              border: "1px solid #0000001a",
              padding: "16px 54px",
              fontFamily: "'Satoshi-Medium', Helvetica",
              fontWeight: 500,
              fontSize: "16px",
              color: "#000000",
              textTransform: "none",
              "&:hover": {
                border: "1px solid #0000001a",
                backgroundColor: "transparent",
              },
            }}>
            View All
          </Button>
        </Stack>

        <BrowseByDressStyleSection />

        <OurHappyCustomersSection />

        <TestimonialsSection />

        <StayUpdatedSection />

        <FooterSection />

        <NewArrivalsSection />

        <TopSellingSection />
      </Box>
    </ThemeProvider>
  );
};

export default Homepage;
