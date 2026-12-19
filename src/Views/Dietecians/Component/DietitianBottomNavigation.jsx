
import React, { memo } from "react";
import { Box, Stack, Typography } from "@mui/material";
import {
    UserRound,
    ClipboardList,
    Utensils,
} from "lucide-react";

const navigationItems = [
    {
        id: "PATIENT",
        label: "Patient",
        icon: UserRound,
    },
    {
        id: "ASSESSMENT",
        label: "Assessment",
        icon: ClipboardList,
    },
    {
        id: "DIET",
        label: "Diet Entry",
        icon: Utensils,
    },
];

const DietitianBottomNavigation = ({
    activeTab,
    onChange,
}) => {
    return (
        <Box
            sx={{
                position: "absolute",
                bottom: 18,
                left: "50%",
                transform: "translateX(-50%)",
                width: "calc(100% - 32px)",
                maxWidth: 390,
                zIndex: 1300,
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-around"
                sx={{
                    bgcolor: "#fff",
                    border: "1px solid #E8EAF0",
                    borderRadius: "22px",
                    px: 1,
                    py: 1,
                    boxShadow: "0 8px 30px rgba(30, 25, 45, 0.16)",
                }}
            >
                {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;

                    return (
                        <Box
                            key={item.id}
                            onClick={() => onChange(item.id)}
                            sx={{
                                flex: 1,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexDirection: "column",
                                gap: 0.5,
                                py: 0.7,
                                borderRadius: "15px",
                                bgcolor: active ? "#F3EBFA" : "transparent",
                                color: active ? "#7045A5" : "#89919D",
                                transition: "all 0.2s ease",
                            }}
                        >
                            <Icon
                                size={20}
                                strokeWidth={active ? 2.5 : 1.8}
                            />

                            <Typography
                                sx={{
                                    fontSize: 10,
                                    fontWeight: active ? 800 : 600,
                                }}
                            >
                                {item.label}
                            </Typography>
                        </Box>
                    );
                })}
            </Stack>
        </Box>
    );
};

export default memo(DietitianBottomNavigation);
