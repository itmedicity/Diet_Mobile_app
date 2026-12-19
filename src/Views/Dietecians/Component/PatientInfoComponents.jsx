
import React, { memo } from "react";
import { Box, Stack, Typography } from "@mui/material";

const colors = {
    text: "#263238",
    muted: "#7B8490",
};

export const InfoItem = memo(({ label, value, icon: Icon }) => (
    <Stack direction="row" spacing={1.2} alignItems="center">
        {Icon && (
            <Box
                sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "10px",
                    bgcolor: "#F3F4F7",
                    color: colors.muted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}
            >
                <Icon size={16} />
            </Box>
        )}

        <Box sx={{ minWidth: 0 }}>
            <Typography fontSize={10.5} color={colors.muted}>
                {label}
            </Typography>

            <Typography
                fontSize={12.5}
                fontWeight={600}
                color={colors.text}
                sx={{ overflowWrap: "anywhere" }}
            >
                {value || "-"}
            </Typography>
        </Box>
    </Stack>
));

export const SectionHeading = memo(({ title, subtitle }) => (
    <Box mb={2}>
        <Typography fontSize={14} fontWeight={750} color={colors.text}>
            {title}
        </Typography>

        {subtitle && (
            <Typography fontSize={11} color={colors.muted} mt={0.3}>
                {subtitle}
            </Typography>
        )}
    </Box>
));
