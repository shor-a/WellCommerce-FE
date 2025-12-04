import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import { Stack, Typography } from "@mui/material"
import Link from "next/link"

export const NavText = () => {
  return (
    <Stack sx={{ width: "1240px", margin: "0 auto", paddingBottom: "24px" }} direction="row" spacing={1.5} alignItems="center">
      <Stack direction="row" spacing={0.5} alignItems="center">
        <Link href="/" style={{ textDecoration: "none" }}>
          <Typography
            sx={{
              fontFamily: "'Satoshi-Regular', Helvetica, Arial, sans-serif",
              fontWeight: 400,
              color: "rgba(0, 0, 0, 0.6)",
              fontSize: "16px",
              lineHeight: "normal",
              whiteSpace: "nowrap",
              cursor: "pointer",
              "&:hover": { color: "rgba(0, 0, 0, 0.8)" },
            }}>
            Home
          </Typography>
        </Link>

        <ChevronRightIcon
          sx={{
            width: 16,
            height: 16,
            color: "rgba(0, 0, 0, 0.6)",
          }}
        />
      </Stack>

      <Link href="/category" style={{ textDecoration: "none" }}>
        <Typography
          sx={{
            fontFamily: "'Satoshi-Regular', Helvetica, Arial, sans-serif",
            fontWeight: 400,
            color: "black",
            fontSize: "16px",
            lineHeight: "normal",
            cursor: "pointer",
          }}>
          Casual
        </Typography>
      </Link>
    </Stack>
  )
}

export default NavText
