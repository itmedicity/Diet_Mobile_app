
import React, { memo } from "react";
import { Box, Typography } from "@mui/joy";

import {
  useAllHighlightMaster,
  useAllItemGroupMaster,
} from "../CommonData/UseQuery";

import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import SetMealOutlinedIcon from "@mui/icons-material/SetMealOutlined";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import FastfoodOutlinedIcon from "@mui/icons-material/FastfoodOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import BakeryDiningOutlinedIcon from "@mui/icons-material/BakeryDiningOutlined";
import GrainOutlinedIcon from "@mui/icons-material/GrainOutlined";
import BreakfastDiningOutlinedIcon from "@mui/icons-material/BreakfastDiningOutlined";
import EggOutlinedIcon from "@mui/icons-material/EggOutlined";
import OilBarrelOutlinedIcon from "@mui/icons-material/OilBarrelOutlined";
import YardOutlinedIcon from "@mui/icons-material/YardOutlined";
import BlenderOutlinedIcon from "@mui/icons-material/BlenderOutlined";
import WhatshotOutlinedIcon from "@mui/icons-material/WhatshotOutlined";
import LocalFloristOutlinedIcon from "@mui/icons-material/LocalFloristOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import HealthAndSafetyOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined";

const PRIMARY = "#9d25b8";

const FOOD_GROUP_CONFIG = {
  VG: { icon: SpaOutlinedIcon, color: "#16A34A" },
  NOVEG: { icon: SetMealOutlinedIcon, color: "#DC2626" },
  BVGS: { icon: LocalCafeOutlinedIcon, color: "#B7791F" },
  SK: { icon: FastfoodOutlinedIcon, color: "#EA580C" },
  SN: { icon: RestaurantOutlinedIcon, color: "#D97706" },
  DS: { icon: CakeOutlinedIcon, color: "#DB2777" },
  SW: { icon: BakeryDiningOutlinedIcon, color: "#C0841A" },
  GS: { icon: GrainOutlinedIcon, color: "#A16207" },
  CS: { icon: BreakfastDiningOutlinedIcon, color: "#CA8A04" },
  DP: { icon: EggOutlinedIcon, color: "#0D9488" },
  "F&O": { icon: OilBarrelOutlinedIcon, color: "#64748B" },
  VT: { icon: YardOutlinedIcon, color: "#15803D" },
  CP: { icon: BlenderOutlinedIcon, color: "#7C3AED" },
  SPC: { icon: WhatshotOutlinedIcon, color: "#EA580C" },
  FRT: { icon: LocalFloristOutlinedIcon, color: "#059669" },
};

const HIGHLIGHT_CONFIG = {
  VEG: { icon: SpaOutlinedIcon, color: "#16A34A" },
  NONVEG: { icon: SetMealOutlinedIcon, color: "#DC2626" },
  SPECIAL: { icon: StarBorderOutlinedIcon, color: "#D97706" },
  POPULAR: { icon: FavoriteBorderOutlinedIcon, color: "#E11D48" },
  SPICY: { icon: LocalFireDepartmentOutlinedIcon, color: "#EA580C" },
  HEALTHY: { icon: HealthAndSafetyOutlinedIcon, color: "#0891B2" },
};

const normalizeCode = (value) =>
  String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[\s_-]+/g, "");

const FilterChip = ({
  label,
  selected,
  onClick,
  Icon,
  color = PRIMARY,
}) => (
  <Box
    onClick={onClick}
    sx={{
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 0.7,
      px: 1.4,
      py: 0.8,
      minHeight: 34,
      borderRadius: "12px",
      cursor: "pointer",
      userSelect: "none",
      border: "1px solid",
      borderColor: selected ? color : "#E8E8ED",
      bgcolor: selected ? color : "#FFFFFF",
      color: selected ? "#FFFFFF" : "#555565",
      boxShadow: selected
        ? `0 3px 9px ${color}30`
        : "0 1px 3px rgba(0,0,0,0.04)",
      transition: "all 0.2s ease",
      "&:hover": {
        borderColor: color,
        bgcolor: selected ? color : `${color}0D`,
        transform: "translateY(-1px)",
      },
      "&:active": {
        transform: "scale(0.97)",
      },
    }}
  >
    <Icon
      sx={{
        fontSize: 17,
        color: selected ? "#FFFFFF" : color,
        transition: "color 0.2s ease",
      }}
    />

    <Typography
      sx={{
        fontSize: 10.5,
        fontWeight: selected ? 800 : 650,
        color: "inherit",
        whiteSpace: "nowrap",
        letterSpacing: 0.15,
      }}
    >
      {label}
    </Typography>
  </Box>
);

const FilterScrollRow = ({ children }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 0.8,
      overflowX: "auto",
      overflowY: "hidden",
      whiteSpace: "nowrap",
      py: 0.5,
      px: 0.5,
      "&::-webkit-scrollbar": {
        display: "none",
      },
      scrollbarWidth: "none",
      msOverflowStyle: "none",
    }}
  >
    {children}
  </Box>
);

const SpecialMealSelectScollBox = ({
  selectedFilter = 0,
  setSelectedFilter,
  selectedItemGroup = 0,
  setSelectedItemGroup,
}) => {
  const { data: allHighlights = [] } = useAllHighlightMaster();
  const { data: foodItem = [] } = useAllItemGroupMaster();

  const highlightData = [
    {
      highlight_type_id: 0,
      highlight_name: "ALL",
    },
    ...allHighlights,
  ];

  const foodGroupData = [
    {
      item_group_id: 0,
      group_name: "ALL",
    },
    ...foodItem
      .filter((item) => Number(item.is_active) === 1)
      .sort(
        (a, b) =>
          Number(a.display_order) - Number(b.display_order)
      ),
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 0.8,
        mt: 1,
        minWidth: 0,
      }}
    >
      {/* HIGHLIGHT FILTERS */}
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            px: 0.5,
            mb: 0.3,
          }}
        >
          <AutoAwesomeOutlinedIcon
            sx={{ fontSize: 13, color: PRIMARY }}
          />

          <Typography
            sx={{
              fontSize: 9,
              fontWeight: 800,
              color: "#777783",
              letterSpacing: 0.8,
            }}
          >
            SPECIAL FILTERS
          </Typography>
        </Box>

        <FilterScrollRow>
          {highlightData.map((item) => {
            const isSelected =
              Number(selectedFilter) ===
              Number(item.highlight_type_id);

            const code = normalizeCode(
              item.highlight_code || item.highlight_name
            );

            const config = HIGHLIGHT_CONFIG[code];

            const Icon =
              Number(item.highlight_type_id) === 0
                ? CategoryOutlinedIcon
                : config?.icon || AutoAwesomeOutlinedIcon;

            const color =
              item.color_code ||
              config?.color ||
              PRIMARY;

            return (
              <FilterChip
                key={item.highlight_type_id}
                label={item.highlight_name}
                selected={isSelected}
                Icon={Icon}
                color={color}
                onClick={() =>
                  setSelectedFilter(
                    item.highlight_type_id
                  )
                }
              />
            );
          })}
        </FilterScrollRow>
      </Box>

      {/* FOOD GROUP FILTERS */}
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            px: 0.5,
            mb: 0.3,
          }}
        >
          <RestaurantOutlinedIcon
            sx={{ fontSize: 13, color: "#64748B" }}
          />

          <Typography
            sx={{
              fontSize: 9,
              fontWeight: 800,
              color: "#777783",
              letterSpacing: 0.8,
            }}
          >
            FOOD CATEGORIES
          </Typography>
        </Box>

        <FilterScrollRow>
          {foodGroupData.map((item) => {
            const isSelected =
              Number(selectedItemGroup) ===
              Number(item.item_group_id);

            const config =
              FOOD_GROUP_CONFIG[item.group_code];

            const Icon =
              Number(item.item_group_id) === 0
                ? CategoryOutlinedIcon
                : config?.icon || RestaurantOutlinedIcon;

            const color =
              Number(item.item_group_id) === 0
                ? "#64748B"
                : config?.color || "#64748B";

            return (
              <FilterChip
                key={item.item_group_id}
                label={item.group_name}
                selected={isSelected}
                Icon={Icon}
                color={color}
                onClick={() =>
                  setSelectedItemGroup(
                    item.item_group_id
                  )
                }
              />
            );
          })}
        </FilterScrollRow>
      </Box>
    </Box>
  );
};

export default memo(SpecialMealSelectScollBox);
