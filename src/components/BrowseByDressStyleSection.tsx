import { Box, Grid, Typography } from "@mui/material";

const image15 = "/assets/homepage/image15.png";
const image16 = "/assets/homepage/image16.png";
const image17 = "/assets/homepage/image17.png";
const image18 = "/assets/homepage/image18.png";

const dressStyles = [
  { id: 1, title: "Casual", image: image15, gridSize: { xs: 12, sm: 6 } },
  { id: 2, title: "Formal", image: image16, gridSize: { xs: 12, sm: 6 } },
  { id: 3, title: "Party", image: image17, gridSize: { xs: 12, sm: 6 } },
  { id: 4, title: "Gym", image: image18, gridSize: { xs: 12, sm: 6 } },
];

export const BrowseByDressStyleSection = (): JSX.Element => {
  return (
    <Box
      sx={{
        bgcolor: "#efefef",
        borderRadius: "40px",
        overflow: "hidden",
        py: "70px",
        px: "64px",
      }}>
      <Typography
        sx={{
          fontFamily: "'Integral CF-Bold', Helvetica",
          fontWeight: 700,
          fontSize: "48px",
          color: "#000000",
          textAlign: "center",
          mb: "70px",
        }}>
        BROWSE BY DRESS STYLE
      </Typography>

      <Grid container spacing={2.5}>
        {dressStyles.map((style) => (
          <Grid item {...style.gridSize} key={style.id}>
            <Box
              sx={{
                position: "relative",
                bgcolor: "#ffffff",
                borderRadius: "20px",
                overflow: "hidden",
                height: "289px",
              }}>
              <Box
                component="img"
                src={style.image}
                alt={style.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <Typography
                sx={{
                  position: "absolute",
                  top: "25px",
                  left: "36px",
                  fontFamily: "'Satoshi-Bold', Helvetica",
                  fontWeight: 700,
                  fontSize: "36px",
                  color: "#000000",
                }}>
                {style.title}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
