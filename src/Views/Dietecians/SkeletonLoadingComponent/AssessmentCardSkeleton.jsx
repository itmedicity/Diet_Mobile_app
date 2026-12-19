
import React, { memo } from "react";
import { Box, Paper, Stack, Skeleton } from "@mui/material";

const AssessmentCardSkeleton = ({ colors }) => {
    return (
        <Paper
            elevation={0}
            sx={{
                width: "100%",
                minWidth: 0,
                minHeight: 112,
                p: 1.25,
                boxSizing: "border-box",
                borderRadius: 2.5,
                border: `1px solid ${colors.border}`,
                overflow: "hidden",
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                mb={1}
            >
                <Skeleton
                    variant="rounded"
                    width={30}
                    height={30}
                    sx={{ borderRadius: "9px" }}
                />

                <Skeleton
                    variant="circular"
                    width={15}
                    height={15}
                />
            </Stack>

            <Skeleton
                variant="text"
                width="75%"
                height={17}
                sx={{ transform: "none" }}
            />

            <Skeleton
                variant="text"
                width="95%"
                height={14}
                sx={{
                    mt: 0.4,
                    transform: "none",
                }}
            />
        </Paper>
    );
};

export default memo(AssessmentCardSkeleton);
