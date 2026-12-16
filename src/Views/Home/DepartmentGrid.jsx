
import React, { memo } from "react";

import {
    Box,
    Card,
    Stack,
    Typography,
} from "@mui/material";

import { ArrowOutwardRounded } from "@mui/icons-material";

const DepartmentGrid = ({
    departments = [],
    onDepartmentClick,
}) => {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(2, minmax(0, 1fr))",
                    md: "repeat(3, minmax(0, 1fr))",
                },
                gap: { xs: 1.2, sm: 1.8, md: 2 },
            }}
        >
            {departments.map((department, index) => {
                const color = department.color || "#6575C5";
                const background = department.background || "#EDF0FC";

                return (
                    <Card
                        key={department.id}
                        elevation={0}
                        onClick={() => onDepartmentClick?.(department)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(event) => {
                            if (
                                event.key === "Enter" ||
                                event.key === " "
                            ) {
                                event.preventDefault();
                                onDepartmentClick?.(department);
                            }
                        }}
                        sx={{
                            position: "relative",
                            minWidth: 0,
                            minHeight: { xs: 145, sm: 165 },
                            p: { xs: 1.4, sm: 1.8 },
                            borderRadius: { xs: 2.5, sm: 3 },
                            overflow: "hidden",
                            cursor: "pointer",
                            background: `linear-gradient(145deg, #FFFFFF 0%, ${background} 180%)`,
                            border: "1px solid rgba(255,255,255,0.9)",
                            boxShadow: "0 3px 14px rgba(39,52,88,0.05)",
                            transition: "all 0.25s ease",

                            "&:after": {
                                content: '""',
                                position: "absolute",
                                width: 100,
                                height: 100,
                                borderRadius: "50%",
                                right: -38,
                                top: -42,
                                background: color,
                                opacity: 0.07,
                            },

                            "&:hover": {
                                transform: "translateY(-3px)",
                                boxShadow: `0 10px 24px ${color}25`,
                                borderColor: `${color}60`,
                            },

                            "&:active": {
                                transform: "scale(0.98)",
                            },

                            "&:focus-visible": {
                                outline: `2px solid ${color}`,
                                outlineOffset: 3,
                            },
                        }}
                    >
                        <Stack
                            sx={{
                                position: "relative",
                                zIndex: 1,
                                height: "100%",
                            }}
                            justifyContent="space-between"
                            spacing={1}
                        >
                            {/* TOP ROW */}
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="flex-start"
                            >
                                {/* BIGGER ILLUSTRATION */}
                                <Box
                                    sx={{
                                        width: { xs: 68, sm: 82 },
                                        height: { xs: 68, sm: 82 },
                                        display: "grid",
                                        placeItems: "center",
                                        overflow: "visible",

                                        "& svg": {
                                            width: "100%",
                                            height: "100%",
                                        },
                                    }}
                                >
                                    {department.illustration}
                                </Box>

                                {/* ARROW */}
                                <Box
                                    sx={{
                                        width: 25,
                                        height: 25,
                                        borderRadius: "50%",
                                        bgcolor: "#FFFFFF",
                                        border: `1px solid ${color}25`,
                                        color,
                                        display: "grid",
                                        placeItems: "center",
                                        transition: "all 0.25s ease",

                                        ".MuiCard-root:hover &": {
                                            bgcolor: color,
                                            color: "#FFFFFF",
                                            transform: "rotate(45deg)",
                                        },
                                    }}
                                >
                                    <ArrowOutwardRounded
                                        sx={{ fontSize: 15 }}
                                    />
                                </Box>
                            </Stack>

                            {/* DETAILS */}
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: { xs: 12, sm: 14 },
                                        fontWeight: 800,
                                        color: "#25334D",
                                        lineHeight: 1.35,
                                    }}
                                >
                                    {department.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        mt: 0.4,
                                        fontSize: { xs: 9, sm: 10 },
                                        lineHeight: 1.45,
                                        color: "#78849A",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                    }}
                                >
                                    {department.description}
                                </Typography>

                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{ mt: 1 }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: 8,
                                            fontWeight: 800,
                                            color,
                                            letterSpacing: 0.3,
                                        }}
                                    >
                                        OPEN WORKSPACE
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 9,
                                            color: "#A3ACBC",
                                            fontWeight: 700,
                                            fontVariantNumeric: "tabular-nums",
                                        }}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </Typography>
                                </Stack>
                            </Box>
                        </Stack>
                    </Card>
                );
            })}
        </Box>
    );
};

export default memo(DepartmentGrid);
