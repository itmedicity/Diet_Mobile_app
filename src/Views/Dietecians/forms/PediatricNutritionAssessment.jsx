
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
    Activity,
    Utensils,
    Baby,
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
    background: "#F7F6F9",
};

// --------------------------------------------------
// INITIAL FORM
// --------------------------------------------------

const initialForm = {
    birthWeight: "",
    weight: "",
    weightBelowPercentile: "",
    weightAbovePercentile: "",
    height: "",
    heightBelowPercentile: "",
    heightAbovePercentile: "",

    diagnosis: "",
    nutritionalStatus: "",

    premature: "",
    prematureWeeks: "",

    childAppearance: "",

    recentWeightLoss: "",
    weightLossAmount: "",

    recentHospitalization: [],

    activityLevel: "",
    skippingFood: "",

    foodAllergy: "",
    foodAllergyDetails: "",

    specificDiet: "",
    specificDietDetails: "",

    feedingRoute: "",

    exclusiveBreastFeeding: "",
    breastFeedingContinued: "",
    weaningPeriod: "",

    dietAdvice: "",
    calories: "",
    protein: "",
    fat: "",

    dietitianRemarks: "",

    dietitianName: "",
    assessmentDate: new Date().toISOString().slice(0, 10),

    signature: "",
    signatureTime: "",
};

// --------------------------------------------------
// FIELD STYLES
// --------------------------------------------------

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

// --------------------------------------------------
// FIELD
// --------------------------------------------------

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

// --------------------------------------------------
// SECTION
// --------------------------------------------------

const Section = memo(({
    title,
    subtitle,
    icon: Icon,
    children,
    defaultOpen = true,
}) => {
    const [expanded, setExpanded] = useState(defaultOpen);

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
                    minWidth={0}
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
                        {Icon && <Icon size={17} />}
                    </Box>

                    <Box flex={1} minWidth={0}>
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

// --------------------------------------------------
// PATIENT DETAILS
// --------------------------------------------------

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

// --------------------------------------------------
// CHOICES
// --------------------------------------------------

const Choices = ({
    label,
    options,
    value,
    onChange,
    multiple = false,
}) => {
    const selectedValues = multiple
        ? Array.isArray(value) ? value : []
        : value ? [value] : [];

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

// --------------------------------------------------
// YES / NO
// --------------------------------------------------

const YesNo = ({ label, value, onChange }) => (
    <Choices
        label={label}
        options={["Yes", "No"]}
        value={value}
        onChange={onChange}
    />
);

// --------------------------------------------------
// PERCENTILE FIELD
// --------------------------------------------------

const PercentileField = ({
    title,
    valueBelow,
    valueAbove,
    onBelowChange,
    onAboveChange,
}) => (
    <Box
        sx={{
            border: `1px solid ${colors.border}`,
            borderRadius: 2,
            p: 1.2,
            bgcolor: "#fff",
        }}
    >
        <TextComponent
            value={`${title} Percentile`}
            size={11}
            weight={800}
            color={colors.text}
            mb={1}
        />

        <Stack spacing={1}>
            <Box>
                <TextComponent
                    value="Below 3rd percentile"
                    size={10}
                    color={colors.muted}
                    mb={0.6}
                />

                <Choices
                    options={["Yes", "No"]}
                    value={valueBelow}
                    onChange={onBelowChange}
                />
            </Box>

            <Divider sx={{ borderColor: colors.border }} />

            <Box>
                <TextComponent
                    value="Above 97th percentile"
                    size={10}
                    color={colors.muted}
                    mb={0.6}
                />

                <Choices
                    options={["Yes", "No"]}
                    value={valueAbove}
                    onChange={onAboveChange}
                />
            </Box>
        </Stack>
    </Box>
);

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const PediatricNutritionAssessment = ({
    item = {},
    onBack,
    onSave,
    initialData,
}) => {
    const [form, setForm] = useState(() => ({
        ...initialForm,
        ...initialData,
        recentHospitalization:
            initialData?.recentHospitalization ?? [],
    }));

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
            assessmentType: "PEDIATRIC",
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
                bgcolor: colors.background,
                pb: 11,
            }}
        >
            {/* HEADER */}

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

                    <Box flex={1} minWidth={0}>
                        <TextComponent
                            value="Pediatric Nutrition Assessment"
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
                            value="PEDIATRIC"
                            size={9}
                            weight={800}
                            color={colors.primary}
                        />
                    </Box>
                </Stack>
            </Box>

            {/* FORM CONTENT */}

            <Box
                className="pediatric-print-page"
                sx={{ p: 1.2 }}
            >
                <PatientDetails item={item} />

                {/* ANTHROPOMETRIC MEASUREMENTS */}

                <Section
                    title="Anthropometric Measurements"
                    subtitle="Weight, height and percentile details"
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
                            label="Birth Weight"
                            value={form.birthWeight}
                            onChange={(e) =>
                                update("birthWeight", e.target.value)
                            }
                        />

                        <Field
                            label="Weight (kg)"
                            value={form.weight}
                            onChange={(e) =>
                                update("weight", e.target.value)
                            }
                        />
                    </Box>

                    <PercentileField
                        title="Weight"
                        valueBelow={form.weightBelowPercentile}
                        valueAbove={form.weightAbovePercentile}
                        onBelowChange={(v) =>
                            update("weightBelowPercentile", v)
                        }
                        onAboveChange={(v) =>
                            update("weightAbovePercentile", v)
                        }
                    />

                    <Field
                        label="Length / Height (cm)"
                        value={form.height}
                        onChange={(e) =>
                            update("height", e.target.value)
                        }
                    />

                    <PercentileField
                        title="Length / Height"
                        valueBelow={form.heightBelowPercentile}
                        valueAbove={form.heightAbovePercentile}
                        onBelowChange={(v) =>
                            update("heightBelowPercentile", v)
                        }
                        onAboveChange={(v) =>
                            update("heightAbovePercentile", v)
                        }
                    />
                </Section>

                {/* NUTRITIONAL SCREENING */}

                <Section
                    title="Nutritional Screening"
                    subtitle="Diagnosis and nutritional status"
                    icon={ClipboardList}
                >
                    <Field
                        label="Diagnosis"
                        value={form.diagnosis}
                        onChange={(e) =>
                            update("diagnosis", e.target.value)
                        }
                        multiline
                        rows={2}
                    />

                    <Choices
                        label="Nutritional Status"
                        options={[
                            "Well nourished",
                            "Moderately nourished",
                            "Under nourished",
                        ]}
                        value={form.nutritionalStatus}
                        onChange={(v) =>
                            update("nutritionalStatus", v)
                        }
                    />
                </Section>

                {/* BIRTH AND GROWTH HISTORY */}

                <Section
                    title="Birth & Growth History"
                    subtitle="Prematurity, appearance and weight changes"
                    icon={Baby}
                >
                    <Box>
                        <YesNo
                            label="Was the child premature (born early)?"
                            value={form.premature}
                            onChange={(v) => {
                                update("premature", v);

                                if (v === "No") {
                                    update("prematureWeeks", "");
                                }
                            }}
                        />

                        {form.premature === "Yes" && (
                            <Box mt={1}>
                                <Field
                                    label="How many weeks was the child born early?"
                                    value={form.prematureWeeks}
                                    onChange={(e) =>
                                        update(
                                            "prematureWeeks",
                                            e.target.value
                                        )
                                    }
                                />
                            </Box>
                        )}
                    </Box>

                    <Divider sx={{ borderColor: colors.border }} />

                    <Choices
                        label="How does the child appear?"
                        options={[
                            "Over weight",
                            "Under weight",
                            "Just right",
                            "Short",
                        ]}
                        value={form.childAppearance}
                        onChange={(v) =>
                            update("childAppearance", v)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Box>
                        <YesNo
                            label="Recent Weight Loss / Gain"
                            value={form.recentWeightLoss}
                            onChange={(v) => {
                                update("recentWeightLoss", v);

                                if (v === "No") {
                                    update("weightLossAmount", "");
                                }
                            }}
                        />

                        {form.recentWeightLoss === "Yes" && (
                            <Box mt={1}>
                                <Field
                                    label="If yes, how much?"
                                    value={form.weightLossAmount}
                                    onChange={(e) =>
                                        update(
                                            "weightLossAmount",
                                            e.target.value
                                        )
                                    }
                                />
                            </Box>
                        )}
                    </Box>
                </Section>

                {/* DIETARY AND HEALTH HISTORY */}

                <Section
                    title="Dietary & Health History"
                    subtitle="Symptoms, activity and food habits"
                    icon={Activity}
                >
                    <Choices
                        label="Recent Hospitalization / Symptoms"
                        multiple
                        options={[
                            "Loose stools",
                            "Diarrhea",
                            "Constipation",
                            "Vomiting",
                            "Change in appetite",
                            "Difficulty in swallowing",
                        ]}
                        value={form.recentHospitalization}
                        onChange={(v) =>
                            update("recentHospitalization", v)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Choices
                        label="Activity Level"
                        options={["Active", "Inactive"]}
                        value={form.activityLevel}
                        onChange={(v) =>
                            update("activityLevel", v)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <YesNo
                        label="Habit of Skipping Food"
                        value={form.skippingFood}
                        onChange={(v) =>
                            update("skippingFood", v)
                        }
                    />
                </Section>

                {/* FOOD ALLERGY AND SPECIAL DIET */}

                <Section
                    title="Food Allergy & Special Diet"
                    subtitle="Food intolerance and current diet"
                    icon={Utensils}
                >
                    <Box>
                        <YesNo
                            label="Is your child allergic to or intolerant of any food?"
                            value={form.foodAllergy}
                            onChange={(v) => {
                                update("foodAllergy", v);

                                if (v === "No") {
                                    update("foodAllergyDetails", "");
                                }
                            }}
                        />

                        {form.foodAllergy === "Yes" && (
                            <Box mt={1}>
                                <Field
                                    label="If yes, what food?"
                                    value={form.foodAllergyDetails}
                                    onChange={(e) =>
                                        update(
                                            "foodAllergyDetails",
                                            e.target.value
                                        )
                                    }
                                />
                            </Box>
                        )}
                    </Box>

                    <Divider sx={{ borderColor: colors.border }} />

                    <Box>
                        <YesNo
                            label="Is your child now on a specific diet?"
                            value={form.specificDiet}
                            onChange={(v) => {
                                update("specificDiet", v);

                                if (v === "No") {
                                    update("specificDietDetails", "");
                                }
                            }}
                        />

                        {form.specificDiet === "Yes" && (
                            <Box mt={1}>
                                <Field
                                    label="If yes, what kind?"
                                    value={form.specificDietDetails}
                                    onChange={(e) =>
                                        update(
                                            "specificDietDetails",
                                            e.target.value
                                        )
                                    }
                                />
                            </Box>
                        )}
                    </Box>
                </Section>

                {/* FEEDING HISTORY */}

                <Section
                    title="Feeding History"
                    subtitle="Feeding route, breastfeeding and weaning"
                    icon={HeartPulse}
                >
                    <Choices
                        label="Route of Feeding"
                        options={[
                            "Oral",
                            "Enteral",
                            "Parenteral",
                        ]}
                        value={form.feedingRoute}
                        onChange={(v) =>
                            update("feedingRoute", v)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Choices
                        label="Exclusive Breast Feeding given for"
                        options={[
                            "< 1 month",
                            "4 months",
                            "5 months",
                            "6 months",
                        ]}
                        value={form.exclusiveBreastFeeding}
                        onChange={(v) =>
                            update("exclusiveBreastFeeding", v)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Choices
                        label="Breast Feeding Continued"
                        options={[
                            "3 months or less",
                            "Up to 6 months of age",
                            "Up to 1 year of age",
                            "Up to 2 years of age",
                            "Never given breast milk",
                        ]}
                        value={form.breastFeedingContinued}
                        onChange={(v) =>
                            update("breastFeedingContinued", v)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Choices
                        label="Period at which weaning started"
                        options={[
                            "From 3 month of age",
                            "From 6 month of age",
                            "From 8 month of age",
                        ]}
                        value={form.weaningPeriod}
                        onChange={(v) =>
                            update("weaningPeriod", v)
                        }
                    />
                </Section>

                {/* DIET ADVICE */}

                <Section
                    title="Diet Advice"
                    subtitle="Diet recommendations and nutritional requirements"
                    icon={Utensils}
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

                {/* DIETITIAN REMARKS */}

                <Section
                    title="Dietitian Remarks"
                    subtitle="Additional clinical observations"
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

                {/* DIETITIAN DETAILS */}

                <Section
                    title="Dietitian Details"
                    subtitle="Assessment date and signature"
                    icon={UserRound}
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

                    <Choices
                        label="Time"
                        options={["AM", "PM"]}
                        value={form.signatureTime}
                        onChange={(v) =>
                            update("signatureTime", v)
                        }
                    />
                </Section>

                <TextComponent
                    value="TMCH/IPD/INA/021(A) · 02/2022_Ver02"
                    size={9}
                    color={colors.muted}
                    textAlign="center"
                    mt={1}
                    mb={2}
                />
            </Box>

            {/* BOTTOM ACTION BAR */}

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

            {/* PRINT STYLES */}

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

                        .pediatric-print-page,
                        .pediatric-print-page * {
                            visibility: visible;
                        }

                        .pediatric-print-page {
                            position: absolute !important;
                            top: 0 !important;
                            left: 0 !important;
                            width: 100% !important;
                            max-width: none !important;
                            padding: 0 !important;
                            margin: 0 !important;
                            background: #fff !important;
                        }

                        .pediatric-print-page .MuiPaper-root {
                            break-inside: avoid;
                            box-shadow: none !important;
                        }

                        .pediatric-print-page .MuiCollapse-root {
                            height: auto !important;
                            visibility: visible !important;
                        }

                        .pediatric-print-page .MuiCollapse-wrapper,
                        .pediatric-print-page .MuiCollapse-wrapperInner {
                            height: auto !important;
                            display: block !important;
                            visibility: visible !important;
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

export default memo(PediatricNutritionAssessment);
