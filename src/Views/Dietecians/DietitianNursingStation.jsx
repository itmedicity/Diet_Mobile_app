
import React, { memo, useMemo } from "react";
import { Box } from "@mui/joy";
import TextComponent from "../../components/TextComponent";
import { useNavigate } from "react-router-dom";

import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

const PRIMARY = "#9b1ea9";

const getDietColor = (dietName = "") => {
    const name = dietName.toLowerCase();

    if (name.includes("diabetic")) return "#2563eb";
    if (name.includes("renal")) return "#0d9488";
    if (name.includes("npo")) return "#dc2626";
    if (name.includes("standard")) return "#16a34a";
    if (name.includes("high protein")) return "#9333ea";
    if (name.includes("unassigned")) return "#d97706";

    return "#64748b";
};

const parseDiets = (diets) => {
    if (Array.isArray(diets)) return diets;

    try {
        const parsed = JSON.parse(diets || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const DietitianNursingStationCard = memo(({ item, index, onClick }) => {
    const diets = useMemo(
        () => parseDiets(item?.diets),
        [item?.diets]
    );

    const totalPatients = diets.reduce(
        (total, diet) => total + (Number(diet?.patient_count) || 0),
        0
    );

    const activeDiets = diets.filter(
        (diet) => Number(diet?.patient_count) > 0
    );

    return (
        <Box
            onClick={onClick}
            sx={{
                width: "100%",
                minWidth: 0,
                bgcolor: "#fff",
                border: "1px solid #eee7f0",
                borderRadius: "15px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.2s ease",

                "&:hover": {
                    borderColor: "#c58bce",
                    boxShadow: "0 5px 16px rgba(80,35,90,0.08)",
                    transform: "translateY(-2px)",
                },

                "&:active": {
                    transform: "scale(0.99)",
                },
            }}
        >
            {/* Station Header */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.3,
                    p: 1.5,
                }}
            >
                <Box
                    sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        bgcolor: "#f7eff9",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                    }}
                >
                    <ApartmentOutlinedIcon
                        sx={{ fontSize: 23, color: PRIMARY }}
                    />
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <TextComponent
                        value={item?.fb_ns_code || "N/A"}
                        size={10}
                        weight={800}
                        color={PRIMARY}
                    />

                    <Box sx={{ mt: 0.3 }}>
                        <TextComponent
                            value={item?.fb_ns_name || "Unnamed Station"}
                            size={14}
                            weight={800}
                            color="#332638"
                        />
                    </Box>
                </Box>

                <Box
                    sx={{
                        minWidth: 62,
                        px: 1,
                        py: 0.7,
                        borderRadius: "10px",
                        bgcolor: "#f8f4fa",
                        textAlign: "center",
                        flexShrink: 0,
                    }}
                >
                    <TextComponent
                        value={totalPatients}
                        size={18}
                        weight={900}
                        color={PRIMARY}
                    />
                    <TextComponent
                        value="PATIENTS"
                        size={8}
                        weight={800}
                        color="#94879a"
                    />
                </Box>
            </Box>

            {/* Diet Summary */}
            <Box
                sx={{
                    borderTop: "1px solid #f1edf2",
                    px: 1.5,
                    py: 1.2,
                    bgcolor: "#fdfcfd",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1,
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                        <GroupsOutlinedIcon
                            sx={{ fontSize: 15, color: "#8b7d90" }}
                        />
                        <TextComponent
                            value="DIET DISTRIBUTION"
                            size={9}
                            weight={800}
                            color="#8b7d90"
                        />
                    </Box>

                    <TextComponent
                        value={`${activeDiets.length} DIETS`}
                        size={9}
                        weight={800}
                        color="#a49aa8"
                    />
                </Box>

                {activeDiets.length > 0 ? (
                    <Box
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 0.8,
                        }}
                    >
                        {activeDiets.map((diet, dietIndex) => {
                            const color = getDietColor(diet?.diet_name);

                            return (
                                <Box
                                    key={`${diet?.diet_name}-${dietIndex}`}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.7,
                                        px: 1,
                                        py: 0.65,
                                        borderRadius: "8px",
                                        bgcolor: `${color}0D`,
                                        border: `1px solid ${color}25`,
                                        maxWidth: "100%",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 6,
                                            height: 6,
                                            borderRadius: "50%",
                                            bgcolor: color,
                                            flexShrink: 0,
                                        }}
                                    />

                                    <TextComponent
                                        value={diet?.diet_name || "Unknown"}
                                        size={10}
                                        weight={700}
                                        color="#514653"
                                    />

                                    <Box
                                        sx={{
                                            minWidth: 19,
                                            height: 19,
                                            px: 0.4,
                                            borderRadius: "6px",
                                            bgcolor: `${color}18`,
                                            display: "grid",
                                            placeItems: "center",
                                        }}
                                    >
                                        <TextComponent
                                            value={diet?.patient_count || 0}
                                            size={10}
                                            weight={900}
                                            color={color}
                                        />
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                ) : (
                    <TextComponent
                        value="No diet information available"
                        size={10}
                        color="#a49aa8"
                    />
                )}
            </Box>

            {/* Footer */}
            <Box
                sx={{
                    px: 1.5,
                    py: 0.8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid #f1edf2",
                }}
            >
                <TextComponent
                    value={`STATION ${String(index + 1).padStart(2, "0")}`}
                    size={9}
                    weight={700}
                    color="#aaa0ad"
                />

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <TextComponent
                        value="View station"
                        size={10}
                        weight={700}
                        color={PRIMARY}
                    />
                    <ArrowForwardRoundedIcon
                        sx={{ fontSize: 15, color: PRIMARY }}
                    />
                </Box>
            </Box>
        </Box>
    );
});

const DietitianNursingStation = ({ station = [] }) => {
    const navigate = useNavigate();

    const handleNursingStationClick = (code, name) => {
        navigate("/dietitian/patientlist", {
            state: {
                nsCode: code,
                nsName: name,
            },
        });
    };

    return (
        <Box
            sx={{
                width: "95%",
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    lg: "repeat(3, minmax(0, 1fr))",
                },
                gap: 1.5,
                pb: 2,
            }}
        >
            {station.map((item, index) => (
                <DietitianNursingStationCard
                    key={item?.nurse_station_id || item?.fb_ns_code || index}
                    item={item}
                    index={index}
                    onClick={() =>
                        handleNursingStationClick(
                            item?.fb_ns_code,
                            item?.fb_ns_name
                        )
                    }
                />
            ))}
        </Box>
    );
};

export default memo(DietitianNursingStation);
