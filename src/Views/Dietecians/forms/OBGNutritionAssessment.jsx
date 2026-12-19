
import React, { memo, useState } from "react";

import {
    Box,
    Paper,
    Stack,
    TextField,
    Button,
    Divider,
    ButtonBase,
    IconButton,
} from "@mui/material";

import {
    Save,
    Printer,
    ArrowLeft,
    UserRound,
    Ruler,
    ClipboardList,
    Stethoscope,
    Utensils,
    Activity,
    Salad,
    FileText,
    UserCheck,
    HeartPulse,
    ChevronDown,
    ChevronUp,
    Check,
} from "lucide-react";

import TextComponent from "../../../components/TextComponent";

const PRIMARY = "#7045A5";

const colors = {
    primary: PRIMARY,
    light: "#F5F0FA",
    border: "#EAE5EF",
    text: "#344054",
    muted: "#85818D",
};

const initialForm = {
    height: "",
    weight: "",
    ibw: "",
    bmi: "",
    diagnosis: "",
    nutritionalStatus: "",
    otherMedicalHistory: "",
    obstetricalConditions: [],
    foodAllergy: "",
    foodAllergyDetails: "",
    appetite: "",
    foodHabit: "",
    feedingRoute: "",
    complications: [],
    specificDietManagement: "",
    dietManagementQuality: "",
    deficiencyDisorder: "",
    deficiencyDetails: "",
    foodSupplement: "",
    supplementName: "",
    supplementFrequency: "",
    currentDiet: "",
    dietAdvice: "",
    calories: "",
    protein: "",
    fat: "",
    dietitianRemarks: "",
    dietitianName: "",
    assessmentDate: new Date().toISOString().slice(0, 10),
    signature: "",
};

const inputSx = {
    "& .MuiOutlinedInput-root": {
        borderRadius: 2,
        bgcolor: "#fff",
        fontSize: 12,
        minHeight: 42,
    },
    "& .MuiInputLabel-root": {
        fontSize: 11,
    },
    "& .MuiInputBase-input": {
        py: 1.2,
    },
    "& .MuiInputBase-inputMultiline": {
        py: 0.5,
    },
};

const Section = memo(({ title, subtitle, icon: Icon, children }) => {
    const [expanded, setExpanded] = useState(true);

    return (
        <Paper
            elevation={0}
            sx={{
                p: 1.5,
                mb: 1.2,
                borderRadius: 2.5,
                border: `1px solid ${colors.border}`,
                bgcolor: "#fff",
                overflow: "hidden",
            }}
        >
            <ButtonBase
                onClick={() => setExpanded((prev) => !prev)}
                sx={{
                    width: "100%",
                    textAlign: "left",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    flex={1}
                >
                    <Box
                        sx={{
                            width: 34,
                            height: 34,
                            flexShrink: 0,
                            borderRadius: "10px",
                            bgcolor: colors.light,
                            color: colors.primary,
                            display: "grid",
                            placeItems: "center",
                        }}
                    >
                        <Icon size={17} />
                    </Box>

                    <Box flex={1}>
                        <TextComponent
                            value={title}
                            size={12}
                            weight={800}
                            color={colors.text}
                        />

                        {subtitle && (
                            <TextComponent
                                value={subtitle}
                                size={10}
                                color={colors.muted}
                                mt={0.2}
                            />
                        )}
                    </Box>
                </Stack>

                <IconButton
                    size="small"
                    sx={{ color: colors.muted }}
                >
                    {expanded ? (
                        <ChevronUp size={17} />
                    ) : (
                        <ChevronDown size={17} />
                    )}
                </IconButton>
            </ButtonBase>

            {expanded && (
                <>
                    <Divider sx={{ my: 1.3 }} />
                    <Stack spacing={1.4}>
                        {children}
                    </Stack>
                </>
            )}
        </Paper>
    );
});

const Field = ({
    label,
    value,
    onChange,
    multiline = false,
    rows = 2,
    type = "text",
    disabled = false,
}) => (
    <TextField
        fullWidth
        size="small"
        label={label}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        multiline={multiline}
        rows={multiline ? rows : undefined}
        disabled={disabled}
        InputLabelProps={
            type === "date" ? { shrink: true } : undefined
        }
        sx={inputSx}
    />
);

const Choices = ({
    label,
    options,
    value,
    onChange,
    multiple = false,
}) => {
    const selectedValues = multiple
        ? value || []
        : value
            ? [value]
            : [];

    const handleSelect = (option) => {
        if (multiple) {
            onChange(
                selectedValues.includes(option)
                    ? selectedValues.filter((item) => item !== option)
                    : [...selectedValues, option]
            );
        } else {
            onChange(value === option ? "" : option);
        }
    };

    return (
        <Box>
            {label && (
                <TextComponent
                    value={label}
                    size={11}
                    weight={700}
                    color={colors.text}
                    mb={0.8}
                />
            )}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 0.8,
                }}
            >
                {options.map((option) => {
                    const selected = selectedValues.includes(option);

                    return (
                        <ButtonBase
                            key={option}
                            onClick={() => handleSelect(option)}
                            sx={{
                                minHeight: 38,
                                p: 1,
                                borderRadius: 2,
                                border: `1px solid ${selected
                                    ? colors.primary
                                    : colors.border
                                    }`,
                                bgcolor: selected
                                    ? colors.light
                                    : "#fff",
                                display: "flex",
                                justifyContent: "flex-start",
                                alignItems: "center",
                                gap: 0.7,
                                textAlign: "left",
                            }}
                        >
                            <Box
                                sx={{
                                    width: 15,
                                    height: 15,
                                    flexShrink: 0,
                                    borderRadius: multiple ? 0.8 : "50%",
                                    border: `1.5px solid ${selected
                                        ? colors.primary
                                        : "#C9C4CF"
                                        }`,
                                    bgcolor: selected
                                        ? colors.primary
                                        : "#fff",
                                    display: "grid",
                                    placeItems: "center",
                                }}
                            >
                                {selected && (
                                    <Check size={10} color="#fff" />
                                )}
                            </Box>

                            <TextComponent
                                value={option}
                                size={10}
                                weight={selected ? 700 : 500}
                                color={
                                    selected
                                        ? colors.primary
                                        : colors.text
                                }
                                wrap
                            />
                        </ButtonBase>
                    );
                })}
            </Box>
        </Box>
    );
};

const PatientDetails = ({ item }) => {
    const details = [
        { label: "IP No", value: item?.ip_no },
        { label: "OP No", value: item?.pt_no },
        { label: "Age", value: item?.age },
        {
            label: "Gender",
            value:
                item?.ptc_sex === "M"
                    ? "Male"
                    : item?.ptc_sex === "F"
                        ? "Female"
                        : item?.ptc_sex,
        },
        { label: "Ward", value: item?.fb_ns_name },
        { label: "Bed No", value: item?.fb_bdc_no },
        { label: "Department", value: item?.dept_name },
        { label: "Unit", value: item?.unit_name },
        { label: "Consultant", value: item?.doc_name },
    ];

    return (
        <Paper
            elevation={0}
            sx={{
                p: 1.5,
                mb: 1.2,
                borderRadius: 2.5,
                border: `1px solid ${colors.border}`,
                bgcolor: "#fff",
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                mb={1.3}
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
                    <UserRound size={17} />
                </Box>

                <Box flex={1}>
                    <TextComponent
                        value="Patient Details"
                        size={12}
                        weight={800}
                        color={colors.text}
                    />
                    <TextComponent
                        value="Patient information"
                        size={10}
                        color={colors.muted}
                    />
                </Box>
            </Stack>

            <TextComponent
                value={item?.ptc_ptname || "Patient Name"}
                size={14}
                weight={800}
                color={colors.text}
                mb={1.2}
            />

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 1,
                }}
            >
                {details.map((detail) => (
                    <Box key={detail.label} sx={{ minWidth: 0 }}>
                        <TextComponent
                            value={detail.label}
                            size={9}
                            color={colors.muted}
                        />
                        <TextComponent
                            value={String(detail.value || "-")}
                            size={10}
                            weight={700}
                            color={colors.text}
                            wrap
                        />
                    </Box>
                ))}
            </Box>
        </Paper>
    );
};

const OBGNutritionAssessment = ({
    item = {},
    onBack,
    onSave,
    initialData,
}) => {
    const [form, setForm] = useState({
        ...initialForm,
        ...initialData,
    });

    const update = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSave = () => {
        onSave?.({
            ...form,
            patientIpNo: item?.ip_no,
            patientNo: item?.pt_no,
            patientName: item?.ptc_ptname,
            assessmentType: "OBG",
        });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: 600,
                mx: "auto",
                minHeight: "100dvh",
                bgcolor: "#F7F6F9",
                pb: 11,
            }}
        >
            {/* Header */}
            <Box
                className="no-print"
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    bgcolor: "#fff",
                    borderBottom: `1px solid ${colors.border}`,
                    px: 1.5,
                    py: 1.2,
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                >
                    <IconButton
                        onClick={onBack}
                        size="small"
                        sx={{
                            width: 34,
                            height: 34,
                            border: `1px solid ${colors.border}`,
                            borderRadius: 2,
                        }}
                    >
                        <ArrowLeft size={17} />
                    </IconButton>

                    <Box flex={1}>
                        <TextComponent
                            value="OBG Nutrition Assessment"
                            size={13}
                            weight={800}
                            color={colors.text}
                        />
                        <TextComponent
                            value="Initial Assessment Form"
                            size={10}
                            color={colors.muted}
                        />
                    </Box>

                    <Box
                        sx={{
                            px: 1,
                            py: 0.6,
                            borderRadius: 1.5,
                            bgcolor: colors.light,
                        }}
                    >
                        <TextComponent
                            value="OBG"
                            size={9}
                            weight={800}
                            color={colors.primary}
                        />
                    </Box>
                </Stack>
            </Box>

            <Box sx={{ p: 1.2 }}>
                {/* Patient Details */}
                <PatientDetails item={item} />

                {/* Anthropometric Measurements */}
                <Section
                    title="Anthropometric Measurements"
                    subtitle="Physical measurements"
                    icon={Ruler}
                >
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: 1,
                        }}
                    >
                        <Field
                            label="Height (cm)"
                            value={form.height}
                            onChange={(e) => update("height", e.target.value)}
                        />

                        <Field
                            label="Weight (kg)"
                            value={form.weight}
                            onChange={(e) => update("weight", e.target.value)}
                        />

                        <Field
                            label="IBW"
                            value={form.ibw}
                            onChange={(e) => update("ibw", e.target.value)}
                        />

                        <Field
                            label="BMI"
                            value={form.bmi}
                            onChange={(e) => update("bmi", e.target.value)}
                        />
                    </Box>
                </Section>

                {/* Diagnosis */}
                <Section
                    title="Diagnosis"
                    icon={Stethoscope}
                >
                    <Field
                        label="Diagnosis"
                        value={form.diagnosis}
                        onChange={(e) => update("diagnosis", e.target.value)}
                        multiline
                        rows={2}
                    />
                </Section>

                {/* Nutritional Screening */}
                <Section
                    title="Nutritional Screening Rate"
                    icon={Activity}
                >
                    <Choices
                        options={[
                            "Well nourished",
                            "Moderately nourished",
                            "Severely malnourished",
                        ]}
                        value={form.nutritionalStatus}
                        onChange={(v) => update("nutritionalStatus", v)}
                    />
                </Section>

                {/* Medical History */}
                <Section
                    title="Other Past Medical History"
                    icon={ClipboardList}
                >
                    <Field
                        label="Other past medical history"
                        value={form.otherMedicalHistory}
                        onChange={(e) =>
                            update("otherMedicalHistory", e.target.value)
                        }
                        multiline
                        rows={2}
                    />
                </Section>

                {/* OBG Conditions */}
                <Section
                    title="OBG Conditions"
                    subtitle="Select all applicable conditions"
                    icon={HeartPulse}
                >
                    <Choices
                        multiple
                        options={[
                            "Obstetrical condition (Multiple gestation, Pre-existing diabetes, Anemia)",
                            "Gestational diabetes this pregnancy",
                            "Age ≤30 years of age",
                            "Hb <8 g/dl",
                        ]}
                        value={form.obstetricalConditions}
                        onChange={(v) =>
                            update("obstetricalConditions", v)
                        }
                    />
                </Section>

                {/* Food Allergy */}
                <Section
                    title="Food Allergy / Intolerance"
                    icon={Utensils}
                >
                    <Choices
                        options={["Yes", "No"]}
                        value={form.foodAllergy}
                        onChange={(v) => {
                            update("foodAllergy", v);

                            if (v === "No") {
                                update("foodAllergyDetails", "");
                            }
                        }}
                    />

                    {form.foodAllergy === "Yes" && (
                        <Field
                            label="If Yes, specify"
                            value={form.foodAllergyDetails}
                            onChange={(e) =>
                                update("foodAllergyDetails", e.target.value)
                            }
                        />
                    )}
                </Section>

                {/* Appetite */}
                <Section
                    title="Appetite"
                    icon={Activity}
                >
                    <Choices
                        options={[
                            "Excellent",
                            "Good",
                            "Poor",
                            "No appetite",
                        ]}
                        value={form.appetite}
                        onChange={(v) => update("appetite", v)}
                    />
                </Section>

                {/* Food Habit */}
                <Section
                    title="Food Habit"
                    icon={Salad}
                >
                    <Choices
                        options={[
                            "Veg",
                            "Non-veg",
                            "Ovo-veg",
                            "Pesco-veg",
                        ]}
                        value={form.foodHabit}
                        onChange={(v) => update("foodHabit", v)}
                    />
                </Section>

                {/* Feeding Route */}
                <Section
                    title="Route of Feeding"
                    icon={Utensils}
                >
                    <Choices
                        options={[
                            "Oral",
                            "Enteral",
                            "Parenteral",
                        ]}
                        value={form.feedingRoute}
                        onChange={(v) => update("feedingRoute", v)}
                    />
                </Section>

                {/* Complications */}
                <Section
                    title="OBG Complications"
                    subtitle="Select all applicable complications"
                    icon={HeartPulse}
                >
                    <Choices
                        multiple
                        options={[
                            "Nausea and Vomiting",
                            "Heart Burn",
                            "Constipation",
                            "Edema & leg cramps",
                            "Eclampsia",
                        ]}
                        value={form.complications}
                        onChange={(v) => update("complications", v)}
                    />
                </Section>

                {/* Specific Diet Management */}
                <Section
                    title="Specific Diet Management"
                    icon={Salad}
                >
                    <Choices
                        options={["Yes", "No"]}
                        value={form.specificDietManagement}
                        onChange={(v) => {
                            update("specificDietManagement", v);

                            if (v === "No") {
                                update("dietManagementQuality", "");
                            }
                        }}
                    />

                    {form.specificDietManagement === "Yes" && (
                        <Choices
                            label="If Yes"
                            options={[
                                "Good",
                                "Moderate",
                                "Poor",
                            ]}
                            value={form.dietManagementQuality}
                            onChange={(v) =>
                                update("dietManagementQuality", v)
                            }
                        />
                    )}
                </Section>

                {/* Deficiency Disorder */}
                <Section
                    title="Any Deficiency Disorder"
                    icon={Activity}
                >
                    <Choices
                        options={["Yes", "No"]}
                        value={form.deficiencyDisorder}
                        onChange={(v) => {
                            update("deficiencyDisorder", v);

                            if (v === "No") {
                                update("deficiencyDetails", "");
                            }
                        }}
                    />

                    {form.deficiencyDisorder === "Yes" && (
                        <Field
                            label="If Yes, specify"
                            value={form.deficiencyDetails}
                            onChange={(e) =>
                                update("deficiencyDetails", e.target.value)
                            }
                        />
                    )}
                </Section>

                {/* Food Supplement */}
                <Section
                    title="Using Any Food Supplement"
                    icon={FileText}
                >
                    <Choices
                        options={["Yes", "No"]}
                        value={form.foodSupplement}
                        onChange={(v) => {
                            update("foodSupplement", v);

                            if (v === "No") {
                                update("supplementName", "");
                                update("supplementFrequency", "");
                            }
                        }}
                    />

                    {form.foodSupplement === "Yes" && (
                        <Stack spacing={1}>
                            <Field
                                label="Supplement Name"
                                value={form.supplementName}
                                onChange={(e) =>
                                    update("supplementName", e.target.value)
                                }
                            />

                            <Field
                                label="How often"
                                value={form.supplementFrequency}
                                onChange={(e) =>
                                    update("supplementFrequency", e.target.value)
                                }
                            />
                        </Stack>
                    )}
                </Section>

                {/* Current Diet */}
                <Section
                    title="Current Diet"
                    icon={Utensils}
                >
                    <Field
                        label="Current Diet"
                        value={form.currentDiet}
                        onChange={(e) =>
                            update("currentDiet", e.target.value)
                        }
                        multiline
                        rows={3}
                    />
                </Section>

                {/* Diet Advice */}
                <Section
                    title="Diet Advice"
                    icon={Salad}
                >
                    <Field
                        label="Diet Advice"
                        value={form.dietAdvice}
                        onChange={(e) =>
                            update("dietAdvice", e.target.value)
                        }
                        multiline
                        rows={3}
                    />

                    <TextComponent
                        value="Nutritional Requirements"
                        size={11}
                        weight={800}
                        color={colors.text}
                    />

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                            gap: 0.8,
                        }}
                    >
                        <Field
                            label="Calories"
                            value={form.calories}
                            onChange={(e) =>
                                update("calories", e.target.value)
                            }
                        />

                        <Field
                            label="Protein"
                            value={form.protein}
                            onChange={(e) =>
                                update("protein", e.target.value)
                            }
                        />

                        <Field
                            label="Fat"
                            value={form.fat}
                            onChange={(e) =>
                                update("fat", e.target.value)
                            }
                        />
                    </Box>
                </Section>

                {/* Dietitian Remarks */}
                <Section
                    title="Dietitian Remarks"
                    icon={ClipboardList}
                >
                    <Field
                        label="Dietitian Remarks"
                        value={form.dietitianRemarks}
                        onChange={(e) =>
                            update("dietitianRemarks", e.target.value)
                        }
                        multiline
                        rows={3}
                    />
                </Section>

                {/* Dietitian Details */}
                <Section
                    title="Dietitian Details"
                    subtitle="Assessment completion details"
                    icon={UserCheck}
                >
                    <Field
                        label="Name of the Dietitian"
                        value={form.dietitianName}
                        onChange={(e) =>
                            update("dietitianName", e.target.value)
                        }
                    />

                    <Field
                        label="Assessment Date"
                        type="date"
                        value={form.assessmentDate}
                        onChange={(e) =>
                            update("assessmentDate", e.target.value)
                        }
                    />

                    <Field
                        label="Signature of the Dietitian"
                        value={form.signature}
                        onChange={(e) =>
                            update("signature", e.target.value)
                        }
                    />
                </Section>

                <TextComponent
                    value="TMCH/IPD/INA/021(B) · 11/2020_Ver02"
                    size={9}
                    color={colors.muted}
                    textAlign="center"
                    mt={1}
                    mb={2}
                />
            </Box>

            {/* Sticky Bottom Actions */}
            <Box
                className="no-print"
                sx={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 20,
                    bgcolor: "#fff",
                    borderTop: `1px solid ${colors.border}`,
                    p: 1.2,
                    pb: "max(10px, env(safe-area-inset-bottom))",
                }}
            >
                <Box
                    sx={{
                        maxWidth: 600,
                        mx: "auto",
                        display: "grid",
                        gridTemplateColumns: "0.8fr 1fr 1.5fr",
                        gap: 0.8,
                    }}
                >
                    <Button
                        variant="outlined"
                        startIcon={<ArrowLeft size={14} />}
                        onClick={onBack}
                        sx={{
                            minWidth: 0,
                            minHeight: 42,
                            borderRadius: 2,
                            borderColor: colors.border,
                            color: colors.text,
                            fontSize: 10,
                            fontWeight: 700,
                            textTransform: "none",
                            "& .MuiButton-startIcon": {
                                mr: 0.4,
                            },
                        }}
                    >
                        Back
                    </Button>

                    <Button
                        variant="outlined"
                        startIcon={<Printer size={14} />}
                        onClick={handlePrint}
                        sx={{
                            minWidth: 0,
                            minHeight: 42,
                            borderRadius: 2,
                            borderColor: colors.primary,
                            color: colors.primary,
                            fontSize: 10,
                            fontWeight: 700,
                            textTransform: "none",
                            "& .MuiButton-startIcon": {
                                mr: 0.4,
                            },
                        }}
                    >
                        Print
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={<Save size={15} />}
                        onClick={handleSave}
                        sx={{
                            minWidth: 0,
                            minHeight: 42,
                            borderRadius: 2,
                            bgcolor: colors.primary,
                            boxShadow: "none",
                            fontSize: 10,
                            fontWeight: 800,
                            textTransform: "none",
                            "&:hover": {
                                bgcolor: colors.primary,
                                boxShadow: "none",
                            },
                        }}
                    >
                        Save Assessment
                    </Button>
                </Box>
            </Box>

            {/* Print Styles */}
            <style>
                {`
                    @media print {
                        @page {
                            size: A4;
                            margin: 12mm;
                        }

                        html,
                        body {
                            background: #fff !important;
                            height: auto !important;
                            overflow: visible !important;
                        }

                        body * {
                            visibility: hidden;
                        }

                        .obg-print-page,
                        .obg-print-page * {
                            visibility: visible;
                        }

                        .no-print {
                            display: none !important;
                        }
                    }
                `}
            </style>
        </Box>
    );
};

export default memo(OBGNutritionAssessment);
