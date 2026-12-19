
import React, { memo } from "react";
import { Stack } from "@mui/material";

import TextComponent from "../../../components/TextComponent";

const DietHistoryDetail = ({
    icon: Icon,
    label,
    value,
    colors,
    valueColor,
}) => {
    if (!value) return null;

    return (
        <Stack spacing={0.4} mb={1}>
            <Stack direction="row" alignItems="center" spacing={0.6}>
                {Icon && (
                    <Icon
                        size={13}
                        color={colors.primary}
                    />
                )}

                <TextComponent
                    value={label}
                    size={10}
                    weight={800}
                    color={colors.primary}
                />
            </Stack>

            <TextComponent
                value={value}
                size={11}
                color={valueColor || colors.text}
                wrap
            />
        </Stack>
    );
};

export default memo(DietHistoryDetail);
