
import React, { lazy, memo, Suspense } from "react";
import { Box, Paper, Stack } from "@mui/material";
import { ClipboardList } from "lucide-react";

import TextComponent from "../../../components/TextComponent";
import AssessmentCardSkeleton from "../SkeletonLoadingComponent/AssessmentCardSkeleton";
import { assessmentTypes } from "../../../CommonData/Common";

const AssessmentCard = lazy(() => import("../Component/AssessmentCard"));

const AssessmentForms = ({ colors, onSelectAssessment }) => {
    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: 1150,
                mx: "auto",
                p: 1,
                boxSizing: "border-box",
            }}
        >
            {/* Page Header */}
            <Paper
                elevation={0}
                sx={{
                    p: 1.5,
                    mb: 1.5,
                    borderRadius: 2.5,
                    border: `1px solid ${colors.border}`,
                    bgcolor: "#fff",
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.2}
                >
                    <Box
                        sx={{
                            width: 38,
                            height: 38,
                            flexShrink: 0,
                            borderRadius: "11px",
                            bgcolor: colors.light,
                            color: colors.primary,
                            display: "grid",
                            placeItems: "center",
                        }}
                    >
                        <ClipboardList size={20} />
                    </Box>

                    <Box sx={{ minWidth: 0, flex: 1 }}>
                        <TextComponent
                            value="Assessment Forms"
                            size={14}
                            weight={800}
                            color={colors.text}
                        />

                        <TextComponent
                            value="Select a form to assess the patient's nutritional status."
                            size={10}
                            weight={500}
                            color={colors.muted}
                            mt={0.3}
                            wrap
                        />
                    </Box>
                </Stack>
            </Paper>

            {/* Assessment Section */}
            <Box sx={{ mb: 1 }}>
                <TextComponent
                    value="Available Assessments"
                    size={12}
                    weight={800}
                    color={colors.text}
                />

                <TextComponent
                    value={`${assessmentTypes?.length || 0} assessment forms available`}
                    size={10}
                    weight={500}
                    color={colors.muted}
                    mt={0.3}
                />
            </Box>

            {/* Assessment Cards */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 1,
                    width: "100%",
                }}
            >
                {assessmentTypes?.map((assessment) => (
                    <Suspense
                        key={assessment.id}
                        fallback={
                            <AssessmentCardSkeleton colors={colors} />
                        }
                    >
                        <AssessmentCard
                            assessment={assessment}
                            colors={colors}
                            onClick={onSelectAssessment}
                        />
                    </Suspense>
                ))}
            </Box>
        </Box>
    );
};

export default memo(AssessmentForms);
