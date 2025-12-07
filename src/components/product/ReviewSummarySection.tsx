"use client"
import TuneIcon from "@mui/icons-material/Tune"
import { Box, Button, Divider, IconButton, MenuItem, Select, Stack, Typography } from "@mui/material"
import React, { useState } from "react"
import UserReviewsSection from "./UserReviewSection"
import ShowProducts from "../ShowProducts"
import { reviewsData, collectionsProduct } from "@/constants/ConstData"

export const ReviewSummarySection = () => {
  const [selectedTab, setSelectedTab] = useState("Rating & Reviews")
  const [sortOption, setSortOption] = useState("Latest")

  const tabs = ["Related Products", "Rating & Reviews", "FAQs"]

  return (
    <Stack spacing={0} sx={{ width: "100%", maxWidth: "1240px", margin: "0 auto" }}>
      <Box sx={{ width: "100%", position: "relative" }}>
        <Stack spacing={3}>
          <Box sx={{ position: "relative" }}>
            <Stack
              direction="row"
              spacing={15}
              sx={{
                justifyContent: "center",
                alignItems: "center",
              }}>
              {tabs.map((tab) => (
                <Box
                  key={tab}
                  sx={{
                    position: "relative",
                    cursor: "pointer",
                  }}
                  onClick={() => setSelectedTab(tab)}>
                  <Typography
                    sx={{
                      fontSize: "20px",
                      fontWeight: tab === selectedTab ? 500 : 400,
                      color: tab === selectedTab ? "#000000" : "#00000099",
                      lineHeight: "22px",
                      whiteSpace: "nowrap",
                    }}>
                    {tab}
                  </Typography>
                  {tab === selectedTab && (
                    <Divider
                      sx={{
                        position: "absolute",
                        bottom: -16,
                        left: 0,
                        right: 0,
                        borderBottomWidth: 2,
                        borderColor: "#000000",
                      }}
                    />
                  )}
                </Box>
              ))}
            </Stack>
            <Divider sx={{ mt: 2 }} />
          </Box>
          {selectedTab === "Rating & Reviews" && (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Typography
                  sx={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#000000",
                    lineHeight: "32px",
                  }}>
                  All Reviews
                </Typography>
                <Typography
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#00000099",
                    lineHeight: "22px",
                  }}>
                  ({reviewsData.length})
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                <IconButton
                  sx={{
                    width: 48,
                    height: 48,
                    backgroundColor: "#efefef",
                    borderRadius: "62px",
                    "&:hover": {
                      backgroundColor: "#e0e0e0",
                    },
                  }}>
                  <TuneIcon sx={{ fontSize: 24, color: "#000000" }} />
                </IconButton>

                <Select
                  MenuProps={{
                    disableScrollLock: true,
                  }}
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  sx={{
                    width: 120,
                    height: 48,
                    backgroundColor: "#efefef",
                    borderRadius: "62px",
                    fontSize: "16px",
                    fontWeight: 500,
                    color: "#000000",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none",
                    },
                    "& .MuiSelect-select": {
                      paddingLeft: "20px",
                      paddingRight: "20px",
                    },
                  }}>
                  <MenuItem value="Latest">Latest</MenuItem>
                  <MenuItem value="Oldest">Oldest</MenuItem>
                  <MenuItem value="Highest">Highest</MenuItem>
                  <MenuItem value="Lowest">Lowest</MenuItem>
                </Select>

                <Button
                  disabled={true}
                  variant="contained"
                  sx={{
                    width: 166,
                    height: 48,
                    backgroundColor: "#000000",
                    borderRadius: "62px",
                    fontSize: "16px",
                    fontWeight: 500,
                    color: "#ffffff",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#333333",
                    },
                  }}>
                  Write a Review
                </Button>
              </Stack>
            </Stack>
          )}
        </Stack>
      </Box>
      {selectedTab === "Related Products" && <ShowProducts title="Related Products" productList={collectionsProduct.slice(7, 11)} />}
      {selectedTab === "Rating & Reviews" && <UserReviewsSection />}
    </Stack>
  )
}

export default ReviewSummarySection
