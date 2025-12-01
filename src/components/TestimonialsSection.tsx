import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Box, Button, Stack, Typography } from "@mui/material";
import React from "react";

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

const paymentMethods = [
  "https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5e/Google_Pay_Logo.svg",
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Box
        sx={{
          backgroundColor: "#efefef",
          paddingTop: "90px",
          paddingBottom: "40px",
          position: "relative",
        }}>
        <Box
          sx={{
            maxWidth: "1240px",
            margin: "0 auto",
            paddingX: "20px",
            position: "relative",
            top: "-90px",
          }}>
          <Box
            sx={{
              backgroundColor: "black",
              borderRadius: "20px",
              padding: "36px 64px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "32px",
            }}>
            <Typography
              sx={{
                fontFamily: "'Integral CF-Bold', Helvetica",
                fontWeight: 700,
                color: "white",
                fontSize: "40px",
                lineHeight: "45px",
                letterSpacing: "0px",
                maxWidth: "551px",
              }}>
              STAY UPTO DATE ABOUT OUR LATEST OFFERS
            </Typography>

            <Stack spacing={1.75}>
              <Box
                sx={{
                  backgroundColor: "white",
                  borderRadius: "62px",
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  width: "349px",
                }}>
                <EmailIcon sx={{ color: "rgba(0, 0, 0, 0.4)", fontSize: "24px" }} />
                <Typography
                  sx={{
                    fontFamily: "'Satoshi-Regular', Helvetica",
                    fontWeight: 400,
                    color: "rgba(0, 0, 0, 0.4)",
                    fontSize: "16px",
                    lineHeight: "normal",
                    letterSpacing: "0px",
                  }}>
                  Enter your email address
                </Typography>
              </Box>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  borderRadius: "62px",
                  padding: "12px 16px",
                  width: "349px",
                  fontFamily: "'Satoshi-Medium', Helvetica",
                  fontWeight: 500,
                  fontSize: "16px",
                  lineHeight: "normal",
                  letterSpacing: "0px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                  },
                }}>
                Subscribe to Newsletter
              </Button>
            </Stack>
          </Box>
        </Box>

        <Box
          sx={{
            maxWidth: "1240px",
            margin: "0 auto",
            paddingX: "20px",
            paddingTop: "50px",
          }}>
          <Stack spacing={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "32px",
              }}>
              <Stack spacing={4.375}>
                <Stack spacing={3.125}>
                  <Typography
                    sx={{
                      fontFamily: "'Integral CF-Bold', Helvetica",
                      fontWeight: 700,
                      color: "black",
                      fontSize: "33.5px",
                      lineHeight: "normal",
                      letterSpacing: "0px",
                    }}>
                    SHOP.CO
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "'Satoshi-Regular', Helvetica",
                      fontWeight: 400,
                      color: "rgba(0, 0, 0, 0.6)",
                      fontSize: "14px",
                      lineHeight: "22px",
                      letterSpacing: "0px",
                      maxWidth: "248px",
                    }}>
                    We have clothes that suits your style and which you're proud to wear. From women to men.
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1.5}>
                  <Box
                    sx={{
                      width: "28px",
                      height: "28px",
                      backgroundColor: "white",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(0, 0, 0, 0.1)",
                      cursor: "pointer",
                    }}>
                    <TwitterIcon sx={{ fontSize: "16px", color: "black" }} />
                  </Box>
                  <Box
                    sx={{
                      width: "28px",
                      height: "28px",
                      backgroundColor: "black",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}>
                    <FacebookIcon sx={{ fontSize: "16px", color: "white" }} />
                  </Box>
                  <Box
                    sx={{
                      width: "28px",
                      height: "28px",
                      backgroundColor: "white",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(0, 0, 0, 0.1)",
                      cursor: "pointer",
                    }}>
                    <InstagramIcon sx={{ fontSize: "16px", color: "black" }} />
                  </Box>
                  <Box
                    sx={{
                      width: "28px",
                      height: "28px",
                      backgroundColor: "white",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(0, 0, 0, 0.1)",
                      cursor: "pointer",
                    }}>
                    <GitHubIcon sx={{ fontSize: "16px", color: "black" }} />
                  </Box>
                </Stack>
              </Stack>

              <Stack spacing={3.25}>
                <Typography
                  sx={{
                    fontFamily: "'Satoshi-Medium', Helvetica",
                    fontWeight: 500,
                    color: "black",
                    fontSize: "16px",
                    lineHeight: "18px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                  }}>
                  COMPANY
                </Typography>
                <Stack spacing={2}>
                  {footerLinks.company.map((link, index) => (
                    <Typography
                      key={index}
                      component="a"
                      href={link.href}
                      sx={{
                        fontFamily: "'Satoshi-Regular', Helvetica",
                        fontWeight: 400,
                        color: "rgba(0, 0, 0, 0.6)",
                        fontSize: "16px",
                        lineHeight: "19px",
                        letterSpacing: "0px",
                        textDecoration: "none",
                        cursor: "pointer",
                        "&:hover": {
                          color: "black",
                        },
                      }}>
                      {link.label}
                    </Typography>
                  ))}
                </Stack>
              </Stack>

              <Stack spacing={3.25}>
                <Typography
                  sx={{
                    fontFamily: "'Satoshi-Medium', Helvetica",
                    fontWeight: 500,
                    color: "black",
                    fontSize: "16px",
                    lineHeight: "18px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                  }}>
                  HELP
                </Typography>
                <Stack spacing={2}>
                  {footerLinks.help.map((link, index) => (
                    <Typography
                      key={index}
                      component="a"
                      href={link.href}
                      sx={{
                        fontFamily: "'Satoshi-Regular', Helvetica",
                        fontWeight: 400,
                        color: "rgba(0, 0, 0, 0.6)",
                        fontSize: "16px",
                        lineHeight: "19px",
                        letterSpacing: "0px",
                        textDecoration: "none",
                        cursor: "pointer",
                        "&:hover": {
                          color: "black",
                        },
                      }}>
                      {link.label}
                    </Typography>
                  ))}
                </Stack>
              </Stack>

              <Stack spacing={3.25}>
                <Typography
                  sx={{
                    fontFamily: "'Satoshi-Medium', Helvetica",
                    fontWeight: 500,
                    color: "black",
                    fontSize: "16px",
                    lineHeight: "18px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                  }}>
                  FAQ
                </Typography>
                <Stack spacing={2}>
                  {footerLinks.faq.map((link, index) => (
                    <Typography
                      key={index}
                      component="a"
                      href={link.href}
                      sx={{
                        fontFamily: "'Satoshi-Regular', Helvetica",
                        fontWeight: 400,
                        color: "rgba(0, 0, 0, 0.6)",
                        fontSize: "16px",
                        lineHeight: "19px",
                        letterSpacing: "0px",
                        textDecoration: "none",
                        cursor: "pointer",
                        "&:hover": {
                          color: "black",
                        },
                      }}>
                      {link.label}
                    </Typography>
                  ))}
                </Stack>
              </Stack>

              <Stack spacing={3.25}>
                <Typography
                  sx={{
                    fontFamily: "'Satoshi-Medium', Helvetica",
                    fontWeight: 500,
                    color: "black",
                    fontSize: "16px",
                    lineHeight: "18px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                  }}>
                  RESOURCES
                </Typography>
                <Stack spacing={2}>
                  {footerLinks.resources.map((link, index) => (
                    <Typography
                      key={index}
                      component="a"
                      href={link.href}
                      sx={{
                        fontFamily: "'Satoshi-Regular', Helvetica",
                        fontWeight: 400,
                        color: "rgba(0, 0, 0, 0.6)",
                        fontSize: "16px",
                        lineHeight: "19px",
                        letterSpacing: "0px",
                        textDecoration: "none",
                        cursor: "pointer",
                        "&:hover": {
                          color: "black",
                        },
                      }}>
                      {link.label}
                    </Typography>
                  ))}
                </Stack>
              </Stack>
            </Box>

            <Box
              sx={{
                borderTop: "1px solid rgba(0, 0, 0, 0.1)",
                paddingTop: "25px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "16px",
              }}>
              <Typography
                sx={{
                  fontFamily: "'Satoshi-Regular', Helvetica",
                  fontWeight: 400,
                  color: "rgba(0, 0, 0, 0.6)",
                  fontSize: "14px",
                  lineHeight: "normal",
                  letterSpacing: "0px",
                }}>
                Shop.co © 2000-2023, All Rights Reserved
              </Typography>

              <Stack direction="row" spacing={1.5}>
                {paymentMethods.map((method, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: "46px",
                      height: "30px",
                      backgroundColor: "white",
                      borderRadius: "5px",
                      border: "1px solid rgba(0, 0, 0, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "6px",
                    }}>
                    <img
                      src={method}
                      alt="Payment method"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};
