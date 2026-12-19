
import React, { memo } from "react";
import {
    Box,
    Paper,
    Stack,
    Divider,
    Skeleton,
} from "@mui/material";

const PatientDietOverviewSkeleton = ({ colors }) => {
    return (
        <Box
            sx={{
                maxWidth: 1150,
                mx: "auto",
                py: 1,
                px: { xs: 1.5, sm: 2 },
            }}
        >
            {/* Patient Header Skeleton */}
            <Paper
                elevation={0}
                sx={{
                    mb: 2,
                    p: 1.75,
                    borderRadius: 2.5,
                    border: `1px solid ${colors.border}`,
                    bgcolor: "#FFFFFF",
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.25}
                    >
                        <Skeleton
                            variant="rounded"
                            width={38}
                            height={38}
                            sx={{ borderRadius: "11px" }}
                        />

                        <Box>
                            <Skeleton width={150} height={21} />
                            <Skeleton width={110} height={16} />
                        </Box>
                    </Stack>

                    <Skeleton
                        variant="rounded"
                        width={85}
                        height={23}
                        sx={{ borderRadius: 1.5 }}
                    />
                </Stack>

                <Divider sx={{ my: 1.5 }} />

                {/* Patient Details */}
                <Stack
                    direction="column"
                    rowGap={1.5}
                >
                    {Array.from({ length: 6 }).map((_, index) => (
                        <Stack
                            key={index}
                            direction="row"
                            alignItems="center"
                            spacing={0.75}
                        >
                            <Skeleton
                                variant="circular"
                                width={15}
                                height={15}
                            />

                            <Skeleton width={85} height={16} />
                            <Skeleton width={5} height={16} />
                            <Skeleton width={120} height={16} />
                        </Stack>
                    ))}
                </Stack>
            </Paper>

            {/* Current Diet Plan Skeleton */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 2.5 },
                    borderRadius: 2.5,
                    border: `1px solid ${colors.border}`,
                    mb: 2,
                }}
            >
                {/* Heading and Button */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1,
                    }}
                >
                    <Box>
                        <Skeleton width={145} height={23} />
                        <Skeleton width={190} height={17} />
                    </Box>

                    <Skeleton
                        variant="rounded"
                        width={125}
                        height={32}
                        sx={{ borderRadius: 2 }}
                    />
                </Box>

                {/* Assigned Diet */}
                <Box
                    sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: colors.light,
                        border: "1px solid #E9DDF5",
                        mb: 2,
                    }}
                >
                    <Skeleton width={90} height={16} />
                    <Skeleton width={180} height={30} />
                    <Skeleton width={120} height={18} sx={{ mt: 0.5 }} />

                    <Skeleton
                        width="90%"
                        height={17}
                        sx={{ mt: 1.5 }}
                    />
                    <Skeleton width="65%" height={17} />
                </Box>

                {/* Remarks */}
                <Box
                    sx={{
                        mt: 2,
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: "#F8F9FB",
                    }}
                >
                    <Skeleton width={75} height={16} />
                    <Skeleton width="90%" height={18} sx={{ mt: 0.5 }} />
                </Box>
            </Paper>
        </Box>
    );
};

export default memo(PatientDietOverviewSkeleton);
