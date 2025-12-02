import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import { Stack, Typography } from "@mui/material"

export const NavText = () => {
  return (
    <Stack sx={{ width: "1240px", margin: "0 auto", paddingBottom: "24px" }} direction="row" spacing={1.5} alignItems="center">
      <Stack direction="row" spacing={0.5} alignItems="center">
        <Typography
          sx={{
            fontFamily: "'Satoshi-Regular', Helvetica, Arial, sans-serif",
            fontWeight: 400,
            color: "rgba(0, 0, 0, 0.6)",
            fontSize: "16px",
            lineHeight: "normal",
            whiteSpace: "nowrap",
          }}>
          Home
        </Typography>

        <ChevronRightIcon
          sx={{
            width: 16,
            height: 16,
            color: "rgba(0, 0, 0, 0.6)",
          }}
        />
      </Stack>

      <Typography
        sx={{
          fontFamily: "'Satoshi-Regular', Helvetica, Arial, sans-serif",
          fontWeight: 400,
          color: "black",
          fontSize: "16px",
          lineHeight: "normal",
        }}>
        Casual
      </Typography>
    </Stack>
  )
}

export default NavText
