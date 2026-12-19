
import React, { memo } from "react";
import { Box, Skeleton } from "@mui/material";

const DietEntryTabsSkeleton = () => {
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
            {[1, 2].map((item) => (
                <Box
                    key={item}
                    sx={{
                        minHeight: 39,
                        borderRadius: 2,
                        bgcolor: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 0.8,
                    }}
                >
                    <Skeleton
                        variant="rounded"
                        width={15}
                        height={15}
                    />

                    <Skeleton
                        variant="text"
                        width={75}
                        height={18}
                        sx={{ transform: "none" }}
                    />
                </Box>
            ))}
        </Box>
    );
};

export default memo(DietEntryTabsSkeleton);
