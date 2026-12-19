
import React, { memo, Suspense } from "react";

import {
    Box,
    Paper,
    Stack,
    Button,
    Divider,
} from "@mui/material";

import {
    ClipboardList,
    CalendarDays,
    Clock3,
    Plus,
    Utensils,
    MessageSquareText,
} from "lucide-react";

import TextComponent from "../../../components/TextComponent";
import DietHistoryDetail from "./DietHistoryDetail";
import DietHistoryCard from "./DietHistoryCard";
import DietHistoryCardSkeleton from "../SkeletonLoadingComponent/DietHistoryCardSkeleton";



const DietIntakeHistory = ({
    colors,
    records = [],
    formatDate,
    setActiveTab,
}) => {
    return (
        <Box>
            {/* History Heading */}
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                mb={1.5}
            >
                <Box>
                    <TextComponent
                        value="Diet Intake History"
                        size={13}
                        weight={800}
                        color={colors.text}
                    />

                    <TextComponent
                        value="Previously recorded diet entries"
                        size={10}
                        color={colors.muted}
                        mt={0.3}
                    />
                </Box>

                <Box
                    sx={{
                        px: 1.1,
                        py: 0.6,
                        borderRadius: 2,
                        bgcolor: colors.light,
                        color: colors.primary,
                        fontSize: 10,
                        fontWeight: 800,
                    }}
                >
                    {records.length} Records
                </Box>
            </Stack>

            {/* Empty State */}
            {records.length === 0 ? (
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 2.5,
                        border: `1px dashed ${colors.border}`,
                        textAlign: "center",
                    }}
                >
                    <Box
                        sx={{
                            width: 42,
                            height: 42,
                            mx: "auto",
                            mb: 1,
                            borderRadius: "12px",
                            bgcolor: colors.light,
                            color: colors.primary,
                            display: "grid",
                            placeItems: "center",
                        }}
                    >
                        <ClipboardList size={20} />
                    </Box>

                    <TextComponent
                        value="No diet records yet"
                        size={12}
                        weight={700}
                        color={colors.text}
                    />

                    <TextComponent
                        value="Added diet entries will appear here."
                        size={10}
                        color={colors.muted}
                        mt={0.5}
                        mb={1.5}
                    />

                    <Button
                        size="small"
                        startIcon={<Plus size={14} />}
                        onClick={() => setActiveTab("ENTRY")}
                        sx={{
                            textTransform: "none",
                            fontSize: 11,
                            fontWeight: 700,
                            color: colors.primary,
                        }}
                    >
                        Add First Record
                    </Button>
                </Paper>
            ) : (
                <Stack spacing={1}>
                    {records?.map((record, index) => (
                        <Suspense fallback={<DietHistoryCardSkeleton key={index} />}>
                            <DietHistoryCard
                                key={record.id}
                                record={record}
                                colors={colors}
                                formatDate={formatDate}
                            />
                        </Suspense>
                    ))}
                </Stack>
            )}

            {/* Add Another Entry */}
            {records.length > 0 && (
                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Plus size={15} />}
                    onClick={() => setActiveTab("ENTRY")}
                    sx={{
                        mt: 1.5,
                        minHeight: 40,
                        borderRadius: 2,
                        textTransform: "none",
                        fontSize: 11,
                        fontWeight: 800,
                        color: colors.primary,
                        borderColor: colors.primary,
                    }}
                >
                    Add Another Intake
                </Button>
            )}
        </Box>
    );
};

export default memo(DietIntakeHistory);
