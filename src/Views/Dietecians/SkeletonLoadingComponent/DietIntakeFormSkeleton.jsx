import React, { memo } from "react";
import { Box, Paper, Stack, Skeleton, Divider } from "@mui/material";

const DietIntakeFormSkeleton = () => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 1.5,
                borderRadius: 2.5,
                border: "1px solid #EAE6ED",
                bgcolor: "#fff",
            }}
        >
            {/* Header */}
            <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
                <Skeleton
                    variant="rounded"
                    width={34}
                    height={34}
                    sx={{ borderRadius: "10px" }}
                />

                <Box flex={1}>
                    <Skeleton variant="text" width={120} height={20} />
                    <Skeleton variant="text" width={190} height={15} />
                </Box>
            </Stack>

            <Divider sx={{ mb: 1.5 }} />

            {/* Date and Time */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 1,
                    mb: 1.5,
                }}
            >
                {[1, 2].map((item) => (
                    <Skeleton
                        key={item}
                        variant="rounded"
                        height={40}
                        sx={{ borderRadius: 2 }}
                    />
                ))}
            </Box>

            {/* Diet Prescription */}
            <Stack spacing={0.7} mb={1.5}>
                <Skeleton variant="text" width={125} height={18} />
                <Skeleton
                    variant="rounded"
                    height={72}
                    sx={{ borderRadius: 2 }}
                />
            </Stack>

            {/* Actual Intake */}
            <Stack spacing={0.7} mb={1.5}>
                <Skeleton variant="text" width={100} height={18} />
                <Skeleton
                    variant="rounded"
                    height={72}
                    sx={{ borderRadius: 2 }}
                />
            </Stack>

            {/* Remarks */}
            <Stack spacing={0.7} mb={2}>
                <Skeleton variant="text" width={90} height={18} />
                <Skeleton
                    variant="rounded"
                    height={65}
                    sx={{ borderRadius: 2 }}
                />
            </Stack>

            {/* Submit Button */}
            <Skeleton
                variant="rounded"
                height={42}
                sx={{ borderRadius: 2 }}
            />
        </Paper>
    );
};

export default memo(DietIntakeFormSkeleton);