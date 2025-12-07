import ArrowBackIos from "@mui/icons-material/ArrowBackIos"
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos"
import CheckCircle from "@mui/icons-material/CheckCircle"
import Star from "@mui/icons-material/Star"
import { Box, Paper, Stack, Typography, SxProps, Theme } from "@mui/material"
import { homeReviews } from "@/constants/ConstData"
import {
  rootSx,
  titleSx,
  reviewsContainerSx,
  reviewsRowSx,
  reviewPaperSx,
  blurredSx,
  nameSx,
  reviewTextSx,
  navButtonBoxSx,
  navButtonIconSx,
  starSx,
  checkIconSx,
  navButtonsSx,
} from "../../styles/OurHappyCustomersSection.styles"

export const OurHappyCustomersSection = () => {
  return (
    <Box sx={rootSx}>
      <Stack spacing={6} alignItems="center">
        <Typography variant="h3" sx={titleSx}>
          OUR HAPPY CUSTOMERS
        </Typography>

        <Box sx={reviewsContainerSx}>
          <Stack direction="row" spacing={3} sx={reviewsRowSx}>
            {homeReviews.map((review, index) => {
              const paperSx = { ...reviewPaperSx, ...(review.blurred ? blurredSx : {}) } as SxProps<Theme>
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
                        <Typography sx={nameSx}>{review.name}</Typography>
                        <CheckCircle sx={checkIconSx} />
                      </Stack>

                      <Typography sx={reviewTextSx}>{'"' + review.review + '"'}</Typography>
                    </Stack>
                  </Stack>
                </Paper>
              )
            })}
          </Stack>

          <Stack direction="row" spacing={1} sx={navButtonsSx}>
            <Box sx={navButtonBoxSx}>
              <ArrowBackIos sx={navButtonIconSx} />
            </Box>
            <Box sx={navButtonBoxSx}>
              <ArrowForwardIos sx={navButtonIconSx} />
            </Box>
          </Stack>
        </Box>
      </Stack>
    </Box>
  )
}

export default OurHappyCustomersSection
