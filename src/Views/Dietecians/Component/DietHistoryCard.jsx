
import React, { memo, useState } from "react";

import {
    Paper,
    Stack,
    Box,
    Divider,
    IconButton,
    Collapse,
} from "@mui/material";

import {
    CalendarDays,
    Clock3,
    ChevronDown,
    ChevronUp,
    Utensils,
    ClipboardList,
    MessageSquareText,
} from "lucide-react";

import TextComponent from "../../../components/TextComponent";
import DietHistoryDetail from "./DietHistoryDetail";

const DietHistoryCard = ({
    record,
    colors,
    formatDate,
}) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <Paper
            elevation={0}
            sx={{
                p: 1.4,
                borderRadius: 2.5,
                border: `1px solid ${colors.border}`,
                bgcolor: "#fff",
            }}
        >
            {/* Header */}
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
            >
                <Stack spacing={0.5}>
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.7}
                    >
                        <CalendarDays
                            size={14}
                            color={colors.primary}
                        />

                        <TextComponent
                            value={formatDate(record.date)}
                            size={11}
                            weight={800}
                            color={colors.text}
                        />
                    </Stack>

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                    >
                        <Clock3
                            size={12}
                            color={colors.muted}
                        />

                        <TextComponent
                            value={record.time}
                            size={10}
                            color={colors.muted}
                        />
                    </Stack>
                </Stack>

                <IconButton
                    size="small"
                    onClick={() => setExpanded((prev) => !prev)}
                    sx={{
                        width: 30,
                        height: 30,
                        borderRadius: 2,
                        bgcolor: colors.light,
                        color: colors.primary,
                    }}
                >
                    {expanded ? (
                        <ChevronUp size={17} />
                    ) : (
                        <ChevronDown size={17} />
                    )}
                </IconButton>
            </Stack>

            {/* Expandable Details */}
            <Collapse in={expanded} timeout="auto" unmountOnExit>
                <Divider sx={{ my: 1.2 }} />

                <DietHistoryDetail
                    icon={Utensils}
                    label="Diet Prescription"
                    value={record.prescription}
                    colors={colors}
                />

                <DietHistoryDetail
                    icon={ClipboardList}
                    label="Actual Intake"
                    value={record.actualIntake}
                    colors={colors}
                />

                <DietHistoryDetail
                    icon={MessageSquareText}
                    label="Remarks"
                    value={record.remarks}
                    colors={colors}
                    valueColor={colors.muted}
                />
            </Collapse>
        </Paper>
    );
};

export default memo(DietHistoryCard);
