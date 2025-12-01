import ArrowBackIos from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import CheckCircle from "@mui/icons-material/CheckCircle";
import Star from "@mui/icons-material/Star";
import { Box, Paper, Stack, Typography, SxProps, Theme } from "@mui/material";
import {
  rootSx,
  titleSx,
  reviewsContainerSx,
  reviewsRowSx,
  reviewPaperSx,
  starSx,
  checkIconSx,
  navButtonsSx,
} from "../styles/OurHappyCustomersSection.styles";

const customerReviews = [
  {
    name: "Sarah M.",
    rating: 5,
    review:
      "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
    blurred: true,
  },
  {
    name: "Sarah M.",
    rating: 5,
    review:
      "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
    blurred: false,
  },
  {
    name: "Alex K.",
    rating: 5,
    review:
      "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
    blurred: false,
  },
  {
    name: "James L.",
    rating: 5,
    review:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
    blurred: false,
  },
  {
    name: "Moeen",
    rating: 5,
    review:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
    blurred: true,
  },
];

export const OurHappyCustomersSection = () => {
  return (
    <Box sx={rootSx}>
      <Stack spacing={6} alignItems="center">
        <Typography variant="h3" sx={titleSx}>
          OUR HAPPY CUSTOMERS
        </Typography>

        <Box sx={reviewsContainerSx}>
          <Stack direction="row" spacing={3} sx={reviewsRowSx}>
            {customerReviews.map((review, index) => {
              const paperSx = { ...reviewPaperSx, ...(review.blurred ? { filter: "blur(2px)" } : {}) } as SxProps<Theme>;
              return (
                <Paper key={index} elevation={0} sx={paperSx}>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={0.8}>
                      {[...Array(review.rating)].map((_, starIndex) => (
                        <Star key={starIndex} sx={starSx} />
                      ))}
                    </Stack>

                    <Stack spacing={1.5}>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography sx={{ fontWeight: 700, fontSize: "20px", fontFamily: "Satoshi, sans-serif" }}>
                          {review.name}
                        </Typography>
                        <CheckCircle sx={checkIconSx} />
                      </Stack>

                      <Typography
                        sx={{ color: "rgba(0, 0, 0, 0.6)", fontSize: "16px", lineHeight: "22px", fontFamily: "Satoshi, sans-serif" }}>
                        {'"' + review.review + '"'}
                      </Typography>
                    </Stack>
                  </Stack>
                </Paper>
              );
            })}
          </Stack>

          <Stack direction="row" spacing={1} sx={navButtonsSx}>
            <Box
              sx={{
                width: "24px",
                height: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}>
              <ArrowBackIos sx={{ fontSize: "16px", color: "#000" }} />
            </Box>
            <Box
              sx={{
                width: "24px",
                height: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}>
              <ArrowForwardIos sx={{ fontSize: "16px", color: "#000" }} />
            </Box>
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
};

export default OurHappyCustomersSection;
