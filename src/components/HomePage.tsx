import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Autocomplete, Box, Button, Divider, IconButton, Stack, TextField, Typography, Rating } from "@mui/material";
import React from "react";
import { BrowseByDressStyleSection } from "./BrowseByDressStyleSection";
import { FooterSection } from "./FooterSection";
import { NewArrivalsSection } from "./NewArrivalsSection";
import { OurHappyCustomersSection } from "./OurHappyCustomersSection";
import { StayUpdatedSection } from "./StayUpdatedSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ThemeProvider } from "./ThemeProvider";
import { TopSellingSection } from "./TopSellingSection";
// image assets in public folder
const rectangle2 = "/assets/homepage/rectangle2.png";
const vector1 = "/assets/homepage/vector1.png";
const vector2 = "/assets/homepage/vector2.png";
const vector3 = "/assets/homepage/vector3.png";
const vector4 = "/assets/homepage/vector4.png";
const vector5 = "/assets/homepage/vector5.png";

const image7 = "/assets/homepage/image7.png";
const image8 = "/assets/homepage/image8.png";
const image9 = "/assets/homepage/image9.png";
const image10 = "/assets/homepage/image10.png";

const image11 = "/assets/homepage/image11.png";
const image12 = "/assets/homepage/image12.png";
const image13 = "/assets/homepage/image13.png";
const image14 = "/assets/homepage/image14.png";

const newArrivalsProducts = [
  { id: 1, image: image7, name: "T-shirt with Tape Details", rating: 4.5, ratingCount: 5, price: 120 },
  {
    id: 2,
    image: image8,
    name: "Skinny Fit Jeans",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  { id: 3, image: image9, name: "Checkered Shirt", rating: 4.5, ratingCount: 5, price: 180 },
  { id: 4, image: image10, name: "Sleeve Striped T-shirt", rating: 4.5, ratingCount: 5, price: 130, originalPrice: 160, discount: 30 },
];

const topSellingProducts = [
  { id: 1, image: image11, name: "Vertical Striped Shirt", rating: 5.0, ratingCount: 5, price: 212, originalPrice: 232, discount: 20 },
  { id: 2, image: image12, name: "Courage Graphic T-shirt", rating: 4.0, ratingCount: 5, price: 145 },
  { id: 3, image: image13, name: "Loose Fit Bermuda Shorts", rating: 3.0, ratingCount: 5, price: 80 },
  { id: 4, image: image14, name: "Faded Skinny Jeans", rating: 4.5, ratingCount: 5, price: 210 },
];

const statistics = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

const navigationItems = ["Shop", "On Sale", "New Arrivals", "Brands"];

const brandLogos = [
  { name: "VERSACE", image: vector1 },
  { name: "ZARA", image: vector2 },
  { name: "GUCCI", image: vector3 },
  { name: "PRADA", image: vector4 },
  { name: "Calvin Klein", image: vector5 },
];

const ProductCard = ({ product }: { product: any }) => {
  return (
    <Stack spacing={1} sx={{ width: 295 }}>
      <Box
        sx={{
          width: "100%",
          height: 298,
          backgroundColor: "#f0eeed",
          borderRadius: "20px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Box>

      <Typography sx={{ fontFamily: "'Satoshi-Bold', Helvetica", fontWeight: 700, fontSize: 20, lineHeight: "27px" }}>
        {product.name}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center">
        <Rating value={product.rating} precision={0.5} readOnly size="small" sx={{ color: "#FFC633" }} />
        <Typography sx={{ fontFamily: "'Satoshi-Regular', Helvetica", fontWeight: 400, fontSize: 14 }}>
          {" "}
          {product.rating} / {product.ratingCount}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1.25} alignItems="center">
        <Typography sx={{ fontFamily: "'Satoshi-Bold', Helvetica", fontWeight: 700, fontSize: 24 }}>${product.price}</Typography>
        {product.originalPrice && (
          <>
            <Typography
              sx={{
                fontFamily: "'Satoshi-Bold', Helvetica",
                fontWeight: 700,
                fontSize: 24,
                color: "#00000066",
                textDecoration: "line-through",
              }}>
              ${product.originalPrice}
            </Typography>
            {product.discount && (
              <Box sx={{ backgroundColor: "#ff33331a", borderRadius: "62px", padding: "6px 14px" }}>
                <Typography sx={{ fontFamily: "'Satoshi-Medium', Helvetica", fontWeight: 500, fontSize: 12, color: "#ff3333" }}>
                  -{product.discount}%
                </Typography>
              </Box>
            )}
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
          <Box sx={{ position: "absolute", top: "103px", right: "104px", width: "104px", height: "104px" }}>
            <img src={vector1} alt="Decoration" style={{ width: "100%", height: "100%" }} />
          </Box>

          <Box sx={{ position: "absolute", top: "296px", left: "750px", width: "56px", height: "56px" }}>
            <img src={vector2} alt="Decoration" style={{ width: "100%", height: "100%" }} />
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
              <Box key={index} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={brand.image} alt={brand.name} style={{ maxHeight: "38px", objectFit: "contain" }} />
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
