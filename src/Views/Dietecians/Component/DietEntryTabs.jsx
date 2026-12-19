
import React, { memo } from "react";
import { Box, Button } from "@mui/material";

const DietEntryTabs = ({
    tabs,
    activeTab,
    setActiveTab,
    colors,
}) => {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 0.7,
                p: 0.6,
                mb: 1.5,
                bgcolor: "#F5F3F7",
                borderRadius: 2.5,
            }}
        >
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                    <Button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        startIcon={<Icon size={15} />}
                        sx={{
                            minHeight: 39,
                            borderRadius: 2,
                            textTransform: "none",
                            fontSize: 11,
                            fontWeight: 800,
                            color: isActive
                                ? colors.primary
                                : colors.muted,
                            bgcolor: isActive
                                ? "#fff"
                                : "transparent",
                            boxShadow: isActive
                                ? "0 1px 4px rgba(0,0,0,0.08)"
                                : "none",
                            "&:hover": {
                                bgcolor: isActive
                                    ? "#fff"
                                    : "rgba(0,0,0,0.03)",
                            },
                        }}
                    >
                        {tab.label}
                    </Button>
                );
            })}
        </Box>
    );
};

export default memo(DietEntryTabs);
