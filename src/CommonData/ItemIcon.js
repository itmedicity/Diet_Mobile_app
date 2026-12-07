import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import SetMealOutlinedIcon from "@mui/icons-material/SetMealOutlined";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import FastfoodOutlinedIcon from "@mui/icons-material/FastfoodOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import BakeryDiningOutlinedIcon from "@mui/icons-material/BakeryDiningOutlined";
import GrainOutlinedIcon from "@mui/icons-material/GrainOutlined";
import BreakfastDiningOutlinedIcon from "@mui/icons-material/BreakfastDiningOutlined";
import EggAltOutlinedIcon from "@mui/icons-material/EggAltOutlined";
import OilBarrelOutlinedIcon from "@mui/icons-material/OilBarrelOutlined";
import YardOutlinedIcon from "@mui/icons-material/YardOutlined";
import BlenderOutlinedIcon from "@mui/icons-material/BlenderOutlined";
import WhatshotOutlinedIcon from "@mui/icons-material/WhatshotOutlined";
import LocalFloristOutlinedIcon from "@mui/icons-material/LocalFloristOutlined";
import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";

export const FOOD_ITEM_GROUP_ICONS = {
    VG: SpaOutlinedIcon,
    NOVEG: SetMealOutlinedIcon,
    BVGS: LocalCafeOutlinedIcon,
    SK: FastfoodOutlinedIcon,
    SN: RestaurantOutlinedIcon,
    DS: CakeOutlinedIcon,
    SW: BakeryDiningOutlinedIcon,
    GS: GrainOutlinedIcon,
    CS: BreakfastDiningOutlinedIcon,
    DP: EggAltOutlinedIcon,
    "F&O": OilBarrelOutlinedIcon,
    VT: YardOutlinedIcon,
    CP: BlenderOutlinedIcon,
    SPC: WhatshotOutlinedIcon,
    FRT: LocalFloristOutlinedIcon,
};

export const DEFAULT_FOOD_GROUP_ICON = RestaurantMenuOutlinedIcon;

export const getFoodItemGroupIcon = (groupCode) =>
    FOOD_ITEM_GROUP_ICONS[groupCode] ?? DEFAULT_FOOD_GROUP_ICON;