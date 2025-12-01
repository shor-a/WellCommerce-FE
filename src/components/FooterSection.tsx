import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Box, Button, Divider, Link, Stack, TextField, Typography } from "@mui/material";

const footerLinks = {
  company: [
    { label: "About", href: "#" },
    { label: "Features", href: "#" },
    { label: "Works", href: "#" },
    { label: "Career", href: "#" },
  ],
  help: [
    { label: "Customer Support", href: "#" },
    { label: "Delivery Details", href: "#" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  faq: [
    { label: "Account", href: "#" },
    { label: "Manage Deliveries", href: "#" },
    { label: "Orders", href: "#" },
    { label: "Payments", href: "#" },
  ],
  resources: [
    { label: "Free eBooks", href: "#" },
    { label: "Development Tutorial", href: "#" },
    { label: "How to - Blog", href: "#" },
    { label: "Youtube Playlist", href: "#" },
  ],
};

const socialIcons = [
  { Icon: TwitterIcon, href: "#" },
  { Icon: FacebookIcon, href: "#" },
  { Icon: InstagramIcon, href: "#" },
  { Icon: GitHubIcon, href: "#" },
];

const paymentMethods = [
  {
    src: "/assets/homepage/visa.png",
    alt: "Visa",
  },
  {
    src: "/assets/homepage/mastercard.png",
    alt: "Mastercard",
  },
  {
    src: "/assets/homepage/paypal.png",
    alt: "PayPal",
  },
  {
    src: "/assets/homepage/gpay.png",
    alt: "Google Pay",
  },
  {
    src: "assets/homepage/googlepay.png",
    alt: "Google Pay",
  },
];

export const FooterSection = (): JSX.Element => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1441px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "center",
      }}>
      <Box sx={{ width: "1441px", height: "589px", position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "90px",
            left: "calc(50% - 720px)",
            width: "1443px",
            height: "499px",
          }}>
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: "calc(50% - 722px)",
              width: "1441px",
              height: "499px",
              bgcolor: "#efefef",
            }}
          />

          <Divider
            sx={{
              position: "absolute",
              top: "366px",
              left: "calc(50% - 620px)",
              width: "1240px",
            }}
          />

          <Stack
            direction="row"
            spacing={8}
            sx={{
              position: "absolute",
              top: "140px",
              left: "101px",
              width: "1240px",
              justifyContent: "space-between",
            }}>
            <Stack spacing={4.375}>
              <Stack spacing={3.125}>
                <Typography
                  sx={{
                    fontFamily: "'Integral CF', Helvetica, sans-serif",
                    fontWeight: 700,
                    fontSize: "33.5px",
                    color: "black",
                    lineHeight: "normal",
                  }}>
                  SHOP.CO
                </Typography>

                <Typography
                  sx={{
                    width: "248px",
                    fontFamily: "'Satoshi', Helvetica, sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "rgba(0, 0, 0, 0.6)",
                    lineHeight: "22px",
                  }}>
                  We have clothes that suits your style and which you're proud to wear. From women to men.
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5}>
                {socialIcons.map(({ Icon, href }, index) => (
                  <Link key={index} href={href} sx={{ color: "black", display: "flex" }}>
                    <Icon sx={{ width: "28px", height: "28px" }} />
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi', Helvetica, sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "black",
                  letterSpacing: "3px",
                  lineHeight: "18px",
                }}>
                COMPANY
              </Typography>

              <Stack spacing={2.375}>
                {footerLinks.company.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    underline="none"
                    sx={{
                      fontFamily: "'Satoshi', Helvetica, sans-serif",
                      fontWeight: 400,
                      fontSize: "16px",
                      color: "rgba(0, 0, 0, 0.6)",
                      lineHeight: "19px",
                    }}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi', Helvetica, sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "black",
                  letterSpacing: "3px",
                  lineHeight: "18px",
                }}>
                HELP
              </Typography>

              <Stack spacing={2.375}>
                {footerLinks.help.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    underline="none"
                    sx={{
                      fontFamily: "'Satoshi', Helvetica, sans-serif",
                      fontWeight: 400,
                      fontSize: "16px",
                      color: "rgba(0, 0, 0, 0.6)",
                      lineHeight: "19px",
                    }}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi', Helvetica, sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "black",
                  letterSpacing: "3px",
                  lineHeight: "18px",
                }}>
                FAQ
              </Typography>

              <Stack spacing={2.375}>
                {footerLinks.faq.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    underline="none"
                    sx={{
                      fontFamily: "'Satoshi', Helvetica, sans-serif",
                      fontWeight: 400,
                      fontSize: "16px",
                      color: "rgba(0, 0, 0, 0.6)",
                      lineHeight: "19px",
                      width: "149px",
                    }}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi', Helvetica, sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "black",
                  letterSpacing: "3px",
                  lineHeight: "18px",
                }}>
                RESOURCES
              </Typography>

              <Stack spacing={2.375}>
                {footerLinks.resources.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    underline="none"
                    sx={{
                      fontFamily: "'Satoshi', Helvetica, sans-serif",
                      fontWeight: 400,
                      fontSize: "16px",
                      color: "rgba(0, 0, 0, 0.6)",
                      lineHeight: "19px",
                    }}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              position: "absolute",
              top: "382px",
              left: "1051px",
              width: "299px",
              height: "48px",
              alignItems: "center",
            }}>
            {paymentMethods.map((method, index) => (
              <Box
                key={index}
                component="img"
                src={method.src}
                alt={method.alt}
                sx={{
                  height: "30px",
                  width: "auto",
                  objectFit: "contain",
                  bgcolor: "white",
                  borderRadius: "5px",
                  padding: "5px",
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                }}
              />
            ))}
          </Stack>

          <Typography
            sx={{
              position: "absolute",
              top: "392px",
              left: "101px",
              fontFamily: "'Satoshi', Helvetica, sans-serif",
              fontWeight: 400,
              fontSize: "14px",
              color: "rgba(0, 0, 0, 0.6)",
              textAlign: "right",
              lineHeight: "normal",
            }}>
            Shop.co © 2000-2023, All Rights Reserved
          </Typography>
        </Box>

        <Stack
          direction="row"
          spacing={8}
          sx={{
            position: "absolute",
            top: 0,
            left: "101px",
            width: "1240px",
            bgcolor: "black",
            borderRadius: "20px",
            padding: "36px 64px",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
          <Typography
            sx={{
              width: "551px",
              height: "94px",
              fontFamily: "'Integral CF', Helvetica, sans-serif",
              fontWeight: 700,
              fontSize: "40px",
              color: "white",
              lineHeight: "45px",
            }}>
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </Typography>

          <Stack spacing={1.75}>
            <TextField
              placeholder="Enter your email address"
              variant="outlined"
              InputProps={{
                startAdornment: <EmailIcon sx={{ color: "rgba(0, 0, 0, 0.4)", mr: 1.5 }} />,
                sx: {
                  bgcolor: "white",
                  borderRadius: "62px",
                  fontFamily: "'Satoshi', Helvetica, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  "& fieldset": { border: "none" },
                },
              }}
              sx={{
                width: "349px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "62px",
                },
              }}
            />

            <Button
              variant="contained"
              sx={{
                width: "349px",
                bgcolor: "white",
                color: "black",
                borderRadius: "62px",
                padding: "12px 16px",
                fontFamily: "'Satoshi', Helvetica, sans-serif",
                fontWeight: 500,
                fontSize: "16px",
                textTransform: "none",
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.9)",
                },
              }}>
              Subscribe to Newsletter
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};
