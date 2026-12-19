

import React, { memo } from "react";
import { Box, Button, Chip, Tooltip } from "@mui/joy";
import { useNavigate } from "react-router-dom";

import TextComponent from "../../components/TextComponent";
import BedIcon from "@mui/icons-material/Bed";
import RefreshIcon from "@mui/icons-material/Refresh";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { formatDateTime, PatientstatusConfig } from "../../CommonData/Common";
import { infoNofity } from "../Constant/Constant";
import NoPatientsFound from "../../components/NoPatientsFound";




const PatientBedList = ({
    beds = [],
    stationname,
    Refech,
}) => {



    const navigate = useNavigate();

    const handlebedDetail = (
        item,
        isBlocked
    ) => {
        if (isBlocked) {
            return infoNofity(
                `The Patient ${item?.label} have Done.`
            );
        }

        navigate("/dietitian/details", {
            state: { item, stationname }
        });
    };

    if (!beds?.length) {
        return <NoPatientsFound onRefresh={Refech} />;
    };



    return (
        <Box
            sx={{
                width: "95%",
                display: "flex",
                flexDirection: "column",
                gap: 0.8,
                pb: 2
            }}
        >
            {beds?.map((item) => {
                const admissionStatus =
                    PatientstatusConfig[item?.fb_ipc_curstatus];

                const isBlocked =
                    admissionStatus?.shortLabel !== "ADM";

                const hasOpenAttempt =
                    item?.collection_attempt_id &&
                    item?.followup_status !== "CLOSED" &&
                    item?.followup_status !== "ORDER_PLACED";


                return (
                    <Box
                        key={item?.dietpt_slno}
                        onClick={() =>
                            handlebedDetail(
                                item,
                                isBlocked
                            )
                        }
                        sx={{
                            position: "relative",
                            px: 1.2,
                            py: 1,
                            pl: 1.5,
                            borderRadius: "11px",
                            bgcolor: "#fff",
                            border: "1px solid",
                            borderColor: hasOpenAttempt
                                ? "#e8c78f"
                                : isBlocked
                                    ? "#f1dfc5"
                                    : "#eee7f0",
                            borderLeft: "3px solid",
                            borderLeftColor: hasOpenAttempt
                                ? "#d28b2d"
                                : isBlocked
                                    ? "#e5a044"
                                    : "#9b1ea9",
                            cursor: "pointer",
                            minWidth: 0,
                            transition: "background 0.15s ease",
                            "&:hover": {
                                bgcolor: "#fcf9fd",
                                borderColor: hasOpenAttempt
                                    ? "#d9a85f"
                                    : isBlocked
                                        ? "#e5a044"
                                        : "#c99bd0"
                            },
                            "&:active": {
                                bgcolor: "#f8f0fa"
                            }
                        }}
                    >
                        {/* Patient details */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                                minWidth: 0
                            }}
                        >
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <TextComponent
                                    value={item?.ptc_ptname?.trim() || "-"}
                                    size={16}
                                    weight={800}
                                    color="#302735"
                                    noWrap
                                />


                                <TextComponent
                                    value={`${item?.pt_no || "-"} - ${item?.ip_no || "-"}`}
                                    size={10}
                                    color="#89818e"
                                />
                            </Box>
                            <Box sx={{
                                display: 'flex',
                                justifyContent: 'flex-end',
                                flexDirection: 'column',
                                alignItems: 'flex-end'
                            }}>

                                <TextComponent
                                    value={`${formatDateTime(item?.ipd_date) || "-"}`}
                                    size={10}
                                    color="#89818e"
                                />
                                <Tooltip
                                    title={admissionStatus?.label || "Unknown"}
                                >
                                    <Chip
                                        size="sm"
                                        variant="soft"
                                        color={isBlocked ? "warning" : "success"}
                                        sx={{
                                            height: 21,
                                            fontSize: 9,
                                            fontWeight: 800,
                                            borderRadius: "6px",
                                            flexShrink: 0
                                        }}
                                    >
                                        {admissionStatus?.shortLabel || "-"}
                                    </Chip>
                                </Tooltip>
                            </Box>

                        </Box>

                        {/* Bed and diet */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                                mt: 1,
                                minWidth: 0
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.6,
                                    minWidth: 0,
                                    flex: 1
                                }}
                            >
                                <RestaurantMenuIcon
                                    sx={{
                                        fontSize: 15,
                                        color: "#9b1ea9",
                                        flexShrink: 0
                                    }}
                                />

                                <TextComponent
                                    value={item?.diet_name || "No Diet"}
                                    size={11}
                                    weight={700}
                                    color="#59465e"
                                    noWrap
                                />
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.4,
                                    flexShrink: 0
                                }}
                            >
                                <BedIcon
                                    sx={{ fontSize: 15, color: "#9b1ea9" }}
                                />

                                <TextComponent
                                    value={item?.fb_bdc_no || "-"}
                                    size={11}
                                    weight={800}
                                    color="#49314e"
                                />
                            </Box>

                            <ArrowForwardIosRoundedIcon
                                sx={{
                                    fontSize: 11,
                                    color: "#b5aab9",
                                    ml: 0.3
                                }}
                            />
                        </Box>
                    </Box>
                );
            })}
        </Box>
    );
};

export default memo(PatientBedList);
