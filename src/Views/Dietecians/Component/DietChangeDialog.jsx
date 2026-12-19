import React, { memo, useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Stack,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
    Button,
    Divider,
} from "@mui/material";

import { Flame, Beef, Check } from "lucide-react";
import TextComponent from "../../../components/TextComponent";


const colors = {
    primary: "#7045A5",
    light: "#F5F0FA",
    text: "#263238",
    muted: "#7B8490",
};

const DietChangeDialog = ({
    open,
    onClose,
    diets = [],
    currentDiet,
    initialRemark = "",
    onSave,
}) => {
    const [selectedDietId, setSelectedDietId] = useState("");
    const [remarks, setRemarks] = useState("");

    useEffect(() => {
        if (open) {
            setSelectedDietId(String(currentDiet?.diet_id || ""));
            setRemarks(initialRemark || "");
        }
    }, [open, currentDiet, initialRemark]);

    const selectedDiet = diets.find(
        (diet) => Number(diet.diet_id) === Number(selectedDietId)
    );

    const handleSave = () => {
        if (!selectedDiet) return;

        onSave?.({
            diet: selectedDiet,
            remarks: remarks.trim(),
        });
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 0.5,
                },
            }}
        >
            <DialogTitle sx={{ pb: 1 }}>
                <TextComponent
                    value="Change Patient Diet"
                    size={17}
                    weight={800}
                    color={colors.text}
                />

                <TextComponent
                    value="Select a diet plan and provide remarks if required."
                    size={11}
                    color={colors.muted}
                    mt={0.5}
                />
            </DialogTitle>

            <DialogContent>
                <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                    <InputLabel>Select Diet</InputLabel>

                    <Select
                        value={selectedDietId}
                        label="Select Diet"
                        onChange={(e) => setSelectedDietId(e.target.value)}
                    >
                        {diets.map((diet) => (
                            <MenuItem
                                key={diet.diet_id}
                                value={String(diet.diet_id)}
                            >
                                {diet.diet_name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {selectedDiet && (
                    <Box
                        sx={{
                            mt: 2,
                            p: 2,
                            borderRadius: 2,
                            bgcolor: colors.light,
                            border: "1px solid #E9DDF5",
                        }}
                    >
                        <TextComponent
                            value={selectedDiet.diet_name}
                            size={15}
                            weight={800}
                            color={colors.text}
                        />

                        <TextComponent
                            value={selectedDiet.speciality_name}
                            size={11}
                            color={colors.primary}
                            mt={0.3}
                        />

                        <TextComponent
                            value={selectedDiet.description}
                            size={11.5}
                            color="#626C78"
                            mt={1}
                            wrap
                        />

                        <Divider sx={{ my: 1.5 }} />

                        <Grid container spacing={2}>
                            <Grid item xs={6}>
                                <Stack
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                >
                                    <Flame size={17} color={colors.primary} />

                                    <Box>
                                        <TextComponent
                                            value="Calories / Day"
                                            size={10}
                                            color={colors.muted}
                                        />

                                        <TextComponent
                                            value={`${selectedDiet.calories_per_day} kcal`}
                                            size={14}
                                            weight={800}
                                            color={colors.text}
                                        />
                                    </Box>
                                </Stack>
                            </Grid>

                            <Grid item xs={6}>
                                <Stack
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                >
                                    <Beef size={17} color={colors.primary} />

                                    <Box>
                                        <TextComponent
                                            value="Protein / Day"
                                            size={10}
                                            color={colors.muted}
                                        />

                                        <TextComponent
                                            value={`${selectedDiet.protein_per_day} g`}
                                            size={14}
                                            weight={800}
                                            color={colors.text}
                                        />
                                    </Box>
                                </Stack>
                            </Grid>
                        </Grid>
                    </Box>
                )}

                <Box mt={2.5}>
                    <Box mb={1}>
                        <Stack direction="row" alignItems="center" spacing={0.7}>
                            <TextComponent
                                value="Remarks"
                                size={12}
                                weight={700}
                                color={colors.text}
                            />

                            <TextComponent
                                value="(Optional)"
                                size={10}
                                color={colors.muted}
                            />
                        </Stack>
                    </Box>

                    <TextField
                        fullWidth
                        multiline
                        minRows={3}
                        maxRows={5}
                        size="small"
                        placeholder="Enter reason or remarks for changing the diet..."
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
                <Button
                    onClick={onClose}
                    sx={{
                        textTransform: "none",
                        color: colors.muted,
                        fontWeight: 600,
                    }}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    startIcon={<Check size={16} />}
                    disabled={!selectedDiet}
                    onClick={handleSave}
                    sx={{
                        textTransform: "none",
                        bgcolor: colors.primary,
                        borderRadius: 2,
                        px: 2.5,
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "#5C358D",
                            boxShadow: "none",
                        },
                    }}
                >
                    Save Changes
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default memo(DietChangeDialog);