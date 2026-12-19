
import React, { memo } from "react";
import { Paper, Stack, Skeleton, Box } from "@mui/material";

const DietHistoryCardSkeleton = () => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 1.4,
                borderRadius: 2.5,
                border: "1px solid #EAE6ED",
                bgcolor: "#fff",
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
            >
                <Stack spacing={0.5}>
                    {/* Date */}
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.7}
                    >
                        <Skeleton
                            variant="circular"
                            width={14}
                            height={14}
                        />
                        <Skeleton
                            variant="text"
                            width={105}
                            height={17}
                        />
                    </Stack>

                    {/* Time */}
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                    >
                        <Skeleton
                            variant="circular"
                            width={12}
                            height={12}
                        />
                        <Skeleton
                            variant="text"
                            width={55}
                            height={15}
                        />
                    </Stack>
                </Stack>

                {/* Expand Button */}
                <Skeleton
                    variant="rounded"
                    width={30}
                    height={30}
                    sx={{ borderRadius: 2 }}
                />
            </Stack>
        </Paper>
    );
};

export default memo(DietHistoryCardSkeleton);
