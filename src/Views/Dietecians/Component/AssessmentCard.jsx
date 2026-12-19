
import React, { memo } from "react";
import { Box, Paper, Stack } from "@mui/material";
import { ChevronRight } from "lucide-react";

import TextComponent from "../../../components/TextComponent";

const AssessmentCard = ({
    assessment,
    colors,
    onClick,
}) => {
    const Icon = assessment.icon;

    return (
        <Paper
            elevation={0}
            onClick={() => onClick?.(assessment.goto)}
            sx={{
                width: "100%",
                minWidth: 0,
                minHeight: 112,
                p: 1.25,
                boxSizing: "border-box",
                borderRadius: 2.5,
                border: `1px solid ${colors.border}`,
                cursor: "pointer",
                overflow: "hidden",
                transition: "all 0.2s ease",

                "&:hover": {
                    borderColor: colors.primary,
                    bgcolor: "#FCFAFE",
                },

                "&:active": {
                    transform: "scale(0.98)",
                },
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                mb={1}
            >
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                }}>
                    <Box
                        sx={{
                            width: 30,
                            height: 30,
                            flexShrink: 0,
                            borderRadius: "9px",
                            bgcolor: colors.light,
                            color: colors.primary,
                            display: "grid",
                            placeItems: "center",
                        }}
                    >
                        <Icon size={16} strokeWidth={2} />

                    </Box>

                    <TextComponent
                        value={assessment.title}
                        size={10}
                        weight={800}
                        color={colors.text}
                        wrap
                    />
                </Box>

                <ChevronRight
                    size={15}
                    color={colors.muted}
                />

            </Stack>


            <TextComponent
                value={assessment.description}
                size={9.5}
                weight={600}
                color={colors.muted}
                mt={0.4}
                wrap
            />
        </Paper>
    );
};

export default memo(AssessmentCard);
