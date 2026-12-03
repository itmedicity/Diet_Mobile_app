
import React, { useState } from "react";
import {
    Box,
    Typography,
    IconButton,
    Chip,
} from "@mui/joy";
import {
    StickyNote2Rounded,
    KeyboardArrowDownRounded,
} from "@mui/icons-material";

const DietPlanRemark = ({ details = {} }) => {
    const [open, setOpen] = useState(false);

    const {
        remarks,
        dietitian_remarks,
        dietitian_status,
    } = details;

    if (!remarks?.trim() && !dietitian_remarks?.trim()) return null;

    const RemarkSection = ({ title, remark, status }) => {
        if (!remark?.trim() && !status) return null;

        return (
            <Box sx={{ mb: 1.5 }}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 0.8,
                    }}
                >
                    <Typography
                        sx={{
                            fontWeight: 800,
                            fontSize: 11,
                            color: "text.secondary",
                        }}
                    >
                        {title}
                    </Typography>

                    {status && (
                        <Chip
                            size="sm"
                            variant="soft"
                            color={
                                status === "APPROVED" || status === "COMPLETED"
                                    ? "success"
                                    : status === "REASSIGNED"
                                        ? "warning"
                                        : "neutral"
                            }
                            sx={{
                                fontSize: 9,
                                fontWeight: 700,
                                height: 21,
                            }}
                        >
                            {status.replaceAll("_", " ")}
                        </Chip>
                    )}
                </Box>

                {remark && (
                    <Box
                        sx={{
                            display: "flex",
                            gap: 1.25,
                            p: 1.5,
                            borderRadius: "12px",
                            backgroundColor: "neutral.50",
                        }}
                    >
                        <Box
                            sx={{
                                width: 3,
                                minWidth: 3,
                                borderRadius: "999px",
                                backgroundColor: "primary.400",
                            }}
                        />

                        <Typography
                            level="body-sm"
                            sx={{
                                lineHeight: 1.7,
                                color: "text.primary",
                                whiteSpace: "pre-wrap",
                                wordBreak: "break-word",
                                fontSize: 12,
                            }}
                        >
                            {remark}
                        </Typography>
                    </Box>
                )}
            </Box>
        );
    };

    return (
        <Box
            sx={{
                width: "93%",
                borderRadius: 5,
                backgroundColor: "background.surface",
                border: "1px solid",
                borderColor: "neutral.200",
                overflow: "hidden",
                borderLeft: "2px solid #9d25b8",
                borderRight: "2px solid #9d25b8",
            }}
        >
            <Box
                onClick={() => setOpen((prev) => !prev)}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: 1.5,
                    py: 1.4,
                    cursor: "pointer",
                    userSelect: "none",
                }}
            >
                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        minWidth: 44,
                        borderRadius: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background:
                            "linear-gradient(135deg, var(--joy-palette-primary-softBg), var(--joy-palette-primary-100))",
                    }}
                >
                    <StickyNote2Rounded
                        sx={{
                            fontSize: 23,
                            color: "#9d25b8",
                        }}
                    />
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 800, fontSize: 12 }}>
                        Diet Remarks
                    </Typography>

                    <Typography
                        level="body-xs"
                        sx={{
                            mt: 0.35,
                            color: "text.tertiary",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            fontSize: 10,
                        }}
                    >
                        {open
                            ? "Diet plan and dietitian remarks"
                            : remarks || dietitian_remarks}
                    </Typography>
                </Box>

                <IconButton
                    size="sm"
                    variant="plain"
                    color="neutral"
                    sx={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        backgroundColor: "neutral.softBg",
                    }}
                >
                    <KeyboardArrowDownRounded
                        sx={{
                            fontSize: 22,
                            transition: "transform 0.25s ease",
                            transform: open ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                    />
                </IconButton>
            </Box>

            {open && (
                <Box sx={{ px: 1.5, pb: 0.5 }}>
                    <RemarkSection
                        title="DIET PLAN REMARK"
                        remark={remarks}
                    />

                    <RemarkSection
                        title="DIETITIAN REMARK"
                        remark={dietitian_remarks}
                        status={dietitian_status}
                    />
                </Box>
            )}
        </Box>
    );
};

export default DietPlanRemark;
