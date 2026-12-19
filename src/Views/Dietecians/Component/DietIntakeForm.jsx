
import React, { memo } from "react";

import {
    Box,
    Paper,
    Stack,
    TextField,
    Button,
    Divider,
} from "@mui/material";

import {
    ClipboardList,
    Utensils,
    FileText,
    Plus,
} from "lucide-react";

import TextComponent from "../../../components/TextComponent";

const DietIntakeForm = ({
    colors,
    date,
    setDate,
    time,
    setTime,
    prescription,
    setPrescription,
    actualIntake,
    setActualIntake,
    remarks,
    setRemarks,
    handleAddRecord,
}) => {
    const inputStyle = {
        "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            fontSize: 12,
            bgcolor: "#fff",
        },
        "& .MuiInputLabel-root": {
            fontSize: 12,
        },
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: 1.5,
                borderRadius: 2.5,
                border: `1px solid ${colors.border}`,
                bgcolor: "#fff",
            }}
        >
            {/* Form Heading */}
            <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                mb={1.5}
            >
                <Box
                    sx={{
                        width: 34,
                        height: 34,
                        borderRadius: "10px",
                        bgcolor: colors.light,
                        color: colors.primary,
                        display: "grid",
                        placeItems: "center",
                    }}
                >
                    <ClipboardList size={18} />
                </Box>

                <Box flex={1}>
                    <TextComponent
                        value="New Diet Entry"
                        size={13}
                        weight={800}
                        color={colors.text}
                    />

                    <TextComponent
                        value="Enter the patient's daily intake details"
                        size={10}
                        weight={500}
                        color={colors.muted}
                        mt={0.2}
                    />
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
                <TextField
                    fullWidth
                    type="date"
                    label="Date"
                    size="small"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={inputStyle}
                />

                <TextField
                    fullWidth
                    type="time"
                    label="Time"
                    size="small"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={inputStyle}
                />
            </Box>

            {/* Diet Prescription */}
            <Stack spacing={0.7} mb={1.5}>
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.7}
                >
                    <Utensils size={15} color={colors.primary} />

                    <TextComponent
                        value="Diet Prescription"
                        size={11}
                        weight={800}
                        color={colors.text}
                    />
                </Stack>

                <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    maxRows={10}
                    placeholder="Enter the prescribed diet..."
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    sx={inputStyle}
                />
            </Stack>

            {/* Actual Intake */}
            <Stack spacing={0.7} mb={1.5}>
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.7}
                >
                    <FileText size={15} color={colors.primary} />

                    <TextComponent
                        value="Actual Intake"
                        size={11}
                        weight={800}
                        color={colors.text}
                    />
                </Stack>

                <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    maxRows={10}
                    placeholder="Enter the food actually consumed..."
                    value={actualIntake}
                    onChange={(e) => setActualIntake(e.target.value)}
                    sx={inputStyle}
                />
            </Stack>

            {/* Remarks */}
            <Stack spacing={0.7} mb={2}>
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                >
                    <TextComponent
                        value="Remarks"
                        size={11}
                        weight={800}
                        color={colors.text}
                    />

                    <TextComponent
                        value="(Optional)"
                        size={10}
                        weight={500}
                        color={colors.muted}
                    />
                </Stack>

                <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    maxRows={10}
                    placeholder="Enter additional observations or remarks..."
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    sx={inputStyle}
                />
            </Stack>

            {/* Add Record */}
            <Button
                fullWidth
                variant="contained"
                startIcon={<Plus size={16} />}
                onClick={handleAddRecord}
                disabled={
                    !date ||
                    !time ||
                    !prescription.trim() ||
                    !actualIntake.trim()
                }
                sx={{
                    minHeight: 42,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: 12,
                    fontWeight: 800,
                    bgcolor: colors.primary,
                    boxShadow: "none",
                    "&:hover": {
                        bgcolor: colors.primary,
                        boxShadow: "none",
                    },
                }}
            >
                Add Diet Record
            </Button>
        </Paper>
    );
};

export default memo(DietIntakeForm);
