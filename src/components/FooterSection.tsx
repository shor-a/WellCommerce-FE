import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Box, Button, Divider, Link, Stack, TextField, Typography } from "@mui/material";
import {
  rootSx,
  innerWrapperSx,
  backgroundLayerSx,
  dividerSx,
  topStackSx,
  brandTitleSx,
  descSx,
  socialIconLinkSx,
  socialIconSx,
  sectionTitleSx,
  linkSx,
  paymentImgSx,
  footerNoteSx,
  promoStackSx,
  promoTitleSx,
  inputSx,
  subscribeButtonSx,
} from "../styles/FooterSection.styles";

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

export const FooterSection = () => {
  return (
    <Box sx={rootSx}>
      <Box sx={innerWrapperSx}>
        <Box sx={{ position: "absolute", top: "90px", left: "calc(50% - 720px)", width: "1443px", height: "499px" }}>
          <Box sx={backgroundLayerSx} />

          <Divider sx={dividerSx} />

          <Stack direction="row" spacing={8} sx={topStackSx}>
            <Stack spacing={4.375}>
              <Stack spacing={3.125}>
                <Typography sx={brandTitleSx}>SHOP.CO</Typography>

                <Typography sx={descSx}>
                  We have clothes that suits your style and which you're proud to wear. From women to men.
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5}>
                {socialIcons.map(({ Icon, href }, index) => (
                  <Link key={index} href={href} sx={socialIconLinkSx}>
                    <Icon sx={socialIconSx} />
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography sx={sectionTitleSx}>COMPANY</Typography>

              <Stack spacing={2.375}>
                {footerLinks.company.map((link, index) => (
                  <Link key={index} href={link.href} underline="none" sx={linkSx}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography sx={sectionTitleSx}>HELP</Typography>

              <Stack spacing={2.375}>
                {footerLinks.help.map((link, index) => (
                  <Link key={index} href={link.href} underline="none" sx={linkSx}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography sx={sectionTitleSx}>FAQ</Typography>

              <Stack spacing={2.375}>
                {footerLinks.faq.map((link, index) => (
                  <Link key={index} href={link.href} underline="none" sx={{ ...linkSx, width: "149px" }}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>

            <Stack spacing={3.25}>
              <Typography sx={sectionTitleSx}>RESOURCES</Typography>

              <Stack spacing={2.375}>
                {footerLinks.resources.map((link, index) => (
                  <Link key={index} href={link.href} underline="none" sx={linkSx}>
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Stack>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ position: "absolute", top: "382px", left: "1051px", width: "299px", height: "48px", alignItems: "center" }}>
            {paymentMethods.map((method, index) => (
              <Box key={index} component="img" src={method.src} alt={method.alt} sx={paymentImgSx} />
            ))}
          </Stack>

          <Typography sx={footerNoteSx}>Shop.co © 2000-2023, All Rights Reserved</Typography>
        </Box>

        <Stack direction="row" spacing={8} sx={promoStackSx}>
          <Typography sx={promoTitleSx}>STAY UPTO DATE ABOUT OUR LATEST OFFERS</Typography>

          <Stack spacing={1.75}>
            <TextField
              placeholder="Enter your email address"
              variant="outlined"
              InputProps={{ startAdornment: <EmailIcon sx={{ color: "rgba(0, 0, 0, 0.4)", mr: 1.5 }} />, sx: inputSx }}
              sx={{ width: "349px", "& .MuiOutlinedInput-root": { borderRadius: "62px" } }}
            />

            <Button variant="contained" sx={subscribeButtonSx}>
              Subscribe to Newsletter
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};
