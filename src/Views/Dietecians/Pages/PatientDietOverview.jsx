
import React, { memo } from "react";
import {
    Box,
    Paper,
    Stack,
    Divider,
    Chip,
    Button,
} from "@mui/material";

import {
    UserRound,
    ClipboardList,
    Stethoscope,
    CalendarDays,
    Clock3,
    Pencil,
} from "lucide-react";



// Import your existing formatDate function

import { formatDate } from "../../../CommonData/Common";
import TextComponent from "../../../components/TextComponent";

const PatientDietOverview = ({
    item,
    isActive,
    currentDiet,
    colors,
    openEditDialog,
}) => {
    const patientDetails = [
        {
            label: "Gender",
            value:
                item?.ptc_sex === "M"
                    ? "Male"
                    : item?.ptc_sex === "F"
                        ? "Female"
                        : item?.ptc_sex,
            icon: UserRound,
        },
        {
            label: "Template",
            value: item?.template_name,
            icon: ClipboardList,
        },
        {
            label: "Consultant",
            value: item?.doc_name,
            icon: Stethoscope,
        },
        {
            label: "Diet Start Date",
            value: formatDate(item?.start_date),
            icon: CalendarDays,
        },
        {
            label: "Diet End Date",
            value: item?.end_date
                ? formatDate(item.end_date)
                : "Ongoing",
            icon: Clock3,
        },
        {
            label: "Admission Date",
            value: formatDate(item?.ipd_date),
            icon: CalendarDays,
        },
    ];

    return (
        <Box
            sx={{
                maxWidth: 1150,
                mx: "auto",
                py: 1,
                px: { xs: 1.5, sm: 2 },
            }}
        >
            {/* Patient Header */}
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
                    flexWrap="wrap"
                    gap={1.5}
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.25}
                    >
                        <Box
                            sx={{
                                width: 38,
                                height: 38,
                                borderRadius: "11px",
                                bgcolor: colors.light,
                                color: colors.primary,
                                display: "grid",
                                placeItems: "center",
                                flexShrink: 0,
                            }}
                        >
                            <UserRound size={19} />
                        </Box>

                        <Box minWidth={0}>
                            <TextComponent
                                value={item?.ptc_ptname || "-"}
                                size={14}
                                weight={800}
                                color={colors.text}
                            />

                            <TextComponent
                                value={`${item?.ip_no || "-"} || ${item?.pt_no || "-"}`}
                                size={10.5}
                                weight={800}
                                color={colors.text}
                            />
                        </Box>
                    </Stack>

                    <Chip
                        size="small"
                        label={
                            isActive
                                ? "Active Diet"
                                : item?.diet_status || "N/A"
                        }
                        sx={{
                            height: 23,
                            bgcolor: isActive
                                ? colors.greenLight
                                : "#F1F2F4",
                            color: isActive
                                ? colors.green
                                : colors.muted,
                            fontSize: 10,
                            fontWeight: 700,
                            borderRadius: 1.5,
                        }}
                    />
                </Stack>

                <Divider sx={{ my: 1.5 }} />

                {/* Patient Details */}
                <Stack
                    direction="column"
                    flexWrap="wrap"
                    columnGap={3}
                    rowGap={1.5}
                >
                    {patientDetails.map((detail, index) => {
                        const Icon = detail.icon;

                        return (
                            <Stack
                                key={index}
                                direction="row"
                                alignItems="center"
                                spacing={0.75}
                                sx={{ minWidth: 0 }}
                            >
                                <Icon
                                    size={15}
                                    color={colors.primary}
                                />

                                <TextComponent
                                    value={detail.label?.toUpperCase() || "-"}
                                    size={10.5}
                                    weight={700}
                                    color={colors.muted}
                                />

                                <TextComponent
                                    value=":"
                                    size={10.5}
                                    weight={700}
                                    color={colors.muted}
                                />

                                <TextComponent
                                    value={detail.value?.toString().toUpperCase() || "-"}
                                    size={11.5}
                                    weight={700}
                                    color={colors.text}
                                />
                            </Stack>
                        );
                    })}
                </Stack>
            </Paper>

            {/* Current Diet Plan */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 2.5 },
                    borderRadius: 2.5,
                    border: `1px solid ${colors.border}`,
                    mb: 2,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1,
                    }}
                >
                    <Box>
                        <TextComponent
                            value="Current Diet Plan"
                            size={15}
                            weight={800}
                            color={colors.text}
                        />

                        <TextComponent
                            value="Patient's assigned nutritional plan"
                            size={11}
                            weight={800}
                            mt={0.3}
                            color={colors.muted}
                        />
                    </Box>

                    <Button
                        size="small"
                        variant="contained"
                        startIcon={<Pencil size={15} />}
                        onClick={openEditDialog}
                        sx={{
                            bgcolor: colors.primary,
                            textTransform: "none",
                            borderRadius: 2,
                            fontWeight: 700,
                            fontSize: 10,
                            px: 2,
                            boxShadow: "none",
                            "&:hover": {
                                bgcolor: "#5C358D",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Change Diet plan
                    </Button>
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
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        spacing={1}
                    >
                        <Box>
                            <TextComponent
                                value="ASSIGNED DIET"
                                size={10}
                                weight={700}
                                mb={0.3}
                                color={colors.primary}
                            />

                            <TextComponent
                                value={currentDiet?.diet_name?.toUpperCase() || "-"}
                                size={18}
                                weight={800}
                                color={colors.text}
                            />

                            <TextComponent
                                value={currentDiet?.speciality_name || "General Diet"}
                                size={11}
                                weight={800}
                                color={colors.muted}
                                mt={0.5}
                            />
                        </Box>
                    </Stack>

                    <TextComponent
                        value={currentDiet?.description || "No description available"}
                        size={12}
                        weight={800}
                        color="#626C78"
                        mt={1.5}
                    />
                </Box>

                {/* Remarks */}
                {item?.remarks && (
                    <Box
                        sx={{
                            mt: 2,
                            p: 1.5,
                            borderRadius: 2,
                            bgcolor: "#F8F9FB",
                        }}
                    >
                        <TextComponent
                            value="REMARKS"
                            size={10}
                            weight={700}
                            color={colors.muted}
                        />

                        <TextComponent
                            value={item.remarks}
                            size={12}
                            weight={700}
                            color={colors.text}
                            mt={0.5}
                            wrap
                        />
                    </Box>
                )}
            </Paper>
        </Box>
    );
};

export default memo(PatientDietOverview);
