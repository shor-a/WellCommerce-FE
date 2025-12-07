import CheckCircle from "@mui/icons-material/CheckCircle"
import MoreHoriz from "@mui/icons-material/MoreHoriz"
import Star from "@mui/icons-material/Star"
import StarHalf from "@mui/icons-material/StarHalf"
import { reviewsData } from "@/constants/ConstData"
import { Box, Button, Grid, IconButton, Stack, Typography } from "@mui/material"

const renderStars = (rating: number) => {
  const stars = []
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  for (let i = 0; i < fullStars; i++) {
    stars.push(<Star key={`full-${i}`} sx={{ color: "#FFC633", fontSize: "20px" }} />)
  }

  if (hasHalfStar) {
    stars.push(<StarHalf key="half" sx={{ color: "#FFC633", fontSize: "20px" }} />)
  }

  return stars
}

export const UserReviewsSection = () => {
  return (
    <>
      <Box sx={{ mt: 3 }}>
        <Grid container spacing={3}>
          {reviewsData.map((review) => (
            <Grid size={12} key={review.id}>
              <Box
                sx={{
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  borderRadius: "20px",
                  padding: "28px 32px",
                  height: "100%",
                }}>
                <Stack spacing={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Stack spacing={2} sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={0.5}>
                        {renderStars(review.rating)}
                      </Stack>

                      <Stack spacing={1.5}>
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <Typography
                            sx={{
                              fontFamily: "Satoshi, sans-serif",
                              fontWeight: 700,
                              fontSize: "20px",
                              lineHeight: "22px",
                              color: "#000000",
                            }}>
                            {review.name}
                          </Typography>
                          <CheckCircle
                            sx={{
                              color: "#01AB31",
                              fontSize: "24px",
                            }}
                          />
                        </Stack>

                        <Typography
                          sx={{
                            fontFamily: "Satoshi, sans-serif",
                            fontWeight: 400,
                            fontSize: "16px",
                            lineHeight: "22px",
                            color: "rgba(0, 0, 0, 0.6)",
                          }}>
                          {review.review}
                        </Typography>
                      </Stack>
                    </Stack>

                    <IconButton size="small" sx={{ padding: 0 }}>
                      <MoreHoriz sx={{ color: "rgba(0, 0, 0, 0.4)" }} />
                    </IconButton>
                  </Stack>

                  <Typography
                    sx={{
                      fontFamily: "Satoshi, sans-serif",
                      fontWeight: 500,
                      fontSize: "16px",
                      lineHeight: "22px",
                      color: "rgba(0, 0, 0, 0.6)",
                    }}>
                    {review.date}
                  </Typography>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", mt: "36.4px" }}>
        <Button
          variant="outlined"
          sx={{
            height: "52px",
            minWidth: "230px",
            borderRadius: "62px",
            borderColor: "rgba(0, 0, 0, 0.1)",
            color: "black",
            fontFamily: "Satoshi-Medium, Helvetica",
            fontWeight: 500,
            fontSize: "16px",
            textTransform: "none",
            px: "54px",
            py: "16px",
            "&:hover": {
              borderColor: "rgba(0, 0, 0, 0.2)",
            },
          }}>
          Load More Reviews
        </Button>
      </Box>
    </>
  )
}

export default UserReviewsSection
