import { Box, Typography } from "@mui/material"
import { containerSx, titleSx, cardBaseSx, imageBaseSx, cardTitleSx } from "../../styles/BrowseByDressStyleSection.styles"
import Link from "next/link"

const image15 = "/assets/general/image15.png"
const image16 = "/assets/general/image16.png"
const image17 = "/assets/general/image17.png"
const image18 = "/assets/general/image18.png"

export const BrowseByDressStyleSection = () => {
  return (
    <Box sx={containerSx}>
      <Typography sx={titleSx}>BROWSE BY dress STYLE</Typography>

      <Link href="/category" style={{ textDecoration: "none", color: "inherit" }}>
        <Box sx={{ ...cardBaseSx, top: "192px", left: "64px", width: "407px", height: "289px", cursor: "pointer" }}>
          <Box component="img" src={image15} alt="Casual" sx={{ ...imageBaseSx, width: "407px", height: "289px" }} />
          <Typography sx={cardTitleSx}>Casual</Typography>
        </Box>
      </Link>

      <Link href="/category" style={{ textDecoration: "none", color: "inherit" }}>
        <Box sx={{ ...cardBaseSx, top: "192px", left: "491px", width: "684px", height: "289px", cursor: "pointer" }}>
          <Box component="img" src={image16} alt="Formal" sx={{ ...imageBaseSx, width: "684px", height: "289px" }} />
          <Typography sx={cardTitleSx}>Formal</Typography>
        </Box>
      </Link>

      <Link href="/category" style={{ textDecoration: "none", color: "inherit" }}>
        <Box sx={{ ...cardBaseSx, top: "501px", left: "64px", width: "684px", height: "289px", cursor: "pointer" }}>
          <Box component="img" src={image17} alt="Party" sx={{ ...imageBaseSx, left: "42px", width: "642px", height: "289px" }} />
          <Typography sx={cardTitleSx}>Party</Typography>
        </Box>
      </Link>

      <Link href="/category" style={{ textDecoration: "none", color: "inherit" }}>
        <Box sx={{ ...cardBaseSx, top: "501px", left: "768px", width: "407px", height: "289px", cursor: "pointer" }}>
          <Box component="img" src={image18} alt="Gym" sx={{ ...imageBaseSx, left: "53px", width: "354px", height: "289px" }} />
          <Typography sx={cardTitleSx}>Gym</Typography>
        </Box>
      </Link>
    </Box>
  )
}
