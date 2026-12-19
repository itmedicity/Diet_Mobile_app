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
    ClipboardList,
    Languages,
    BookOpen,
    Users,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Plus,
    Trash2,
    Check,
} from "lucide-react";

import TextComponent from "../../../components/TextComponent";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const PRIMARY = "#7045A5";

const colors = {
    primary: PRIMARY,
    light: "#F5F0FA",
    border: "#EAE5EF",
    text: "#344054",
    muted: "#85818D",
};

// --------------------------------------------------
// INITIAL FORM
// --------------------------------------------------

const initialForm = {
    diagnosis: "",
    procedureSurgery: "",
    allergy: "",

    languagePreference: [],
    otherLanguage: "",

    educationMethod: [],
    educationReason: "",

    educationTopics: [
        { topic: "Type of Diet Advised", provided: false, notApplicable: false, remarks: "" },
        { topic: "Therapeutic / Normal", provided: false, notApplicable: false, remarks: "" },
        { topic: "Food Allowed", provided: false, notApplicable: false, remarks: "" },
        { topic: "Food to avoid", provided: false, notApplicable: false, remarks: "" },
        { topic: "Portion Control", provided: false, notApplicable: false, remarks: "" },
        { topic: "Fluid restrictions", provided: false, notApplicable: false, remarks: "" },
        { topic: "Supplementation (if any)", provided: false, notApplicable: false, remarks: "" },
        { topic: "Special instructions", provided: false, notApplicable: false, remarks: "" },
    ],

    dietEducation: "",
    educationMaterial: "",

    educationRecipients: Array.from({ length: 7 }, () => ({
        name: "",
        relationship: "",
        signature: "",
    })),

    staffName: "",
    staffDesignation: "",
    staffSignature: "",

    assessmentDate: new Date().toISOString().slice(0, 10),
    assessmentTime: "",
    timePeriod: "AM",
};

// --------------------------------------------------
// INPUT STYLES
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
// COMMON FIELD
// --------------------------------------------------

const Field = ({
    label,
    value,
    onChange,
    multiline = false,
    rows = 2,
    type = "text",
    disabled = false,
    placeholder,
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
        placeholder={placeholder}
        InputLabelProps={
            type === "date" ? { shrink: true } : undefined
        }
        sx={inputSx}
    />
);

// --------------------------------------------------
// SECTION
// --------------------------------------------------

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
    value = [],
    onChange,
}) => (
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
                const selected = value.includes(option);

                return (
                    <ButtonBase
                        key={option}
                        onClick={() =>
                            onChange(
                                selected
                                    ? value.filter((item) => item !== option)
                                    : [...value, option]
                            )
                        }
                        sx={{
                            minHeight: 38,
                            p: 1,
                            borderRadius: 2,
                            border: `1px solid ${selected ? colors.primary : colors.border
                                }`,
                            bgcolor: selected ? colors.light : "#fff",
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
                                borderRadius: 0.8,
                                border: `1.5px solid ${selected ? colors.primary : "#C9C4CF"
                                    }`,
                                bgcolor: selected ? colors.primary : "#fff",
                                display: "grid",
                                placeItems: "center",
                            }}
                        >
                            {selected && <Check size={10} color="#fff" />}
                        </Box>

                        <TextComponent
                            value={option}
                            size={10}
                            weight={selected ? 700 : 500}
                            color={selected ? colors.primary : colors.text}
                            wrap
                        />
                    </ButtonBase>
                );
            })}
        </Box>
    </Box>
);

// --------------------------------------------------
// EDUCATION TOPIC
// --------------------------------------------------

const EducationTopicCard = ({
    topic,
    index,
    updateTopic,
}) => (
    <Box
        sx={{
            p: 1.2,
            borderRadius: 2,
            border: `1px solid ${colors.border}`,
            bgcolor: "#fff",
            breakInside: "avoid",
        }}
    >
        <TextComponent
            value={`${index + 1}. ${topic.topic}`}
            size={11}
            weight={800}
            color={colors.text}
            mb={0.8}
            wrap
        />

        <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            mb={1}
        >
            {[
                { key: "provided", label: "Provided" },
                { key: "notApplicable", label: "Not Applicable" },
            ].map((option) => {
                const selected = topic[option.key];

                return (
                    <ButtonBase
                        key={option.key}
                        onClick={() =>
                            updateTopic(index, option.key, !selected)
                        }
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.6,
                            px: 1,
                            py: 0.6,
                            borderRadius: 1.5,
                            border: `1px solid ${selected ? colors.primary : colors.border
                                }`,
                            bgcolor: selected ? colors.light : "#fff",
                        }}
                    >
                        <Box
                            sx={{
                                width: 14,
                                height: 14,
                                borderRadius: 0.6,
                                border: `1.5px solid ${selected ? colors.primary : "#C9C4CF"
                                    }`,
                                bgcolor: selected ? colors.primary : "#fff",
                                display: "grid",
                                placeItems: "center",
                            }}
                        >
                            {selected && <Check size={9} color="#fff" />}
                        </Box>

                        <TextComponent
                            value={option.label}
                            size={10}
                            weight={selected ? 700 : 500}
                            color={selected ? colors.primary : colors.text}
                        />
                    </ButtonBase>
                );
            })}
        </Stack>

        <TextField
            fullWidth
            size="small"
            placeholder="Remarks (optional)"
            value={topic.remarks}
            onChange={(e) =>
                updateTopic(index, "remarks", e.target.value)
            }
            sx={inputSx}
        />
    </Box>
);

// --------------------------------------------------
// RECIPIENT CARD
// --------------------------------------------------

const RecipientCard = ({
    recipient,
    index,
    updateRecipient,
    removeRecipient,
    canRemove,
}) => (
    <Box
        sx={{
            p: 1.2,
            borderRadius: 2,
            border: `1px solid ${colors.border}`,
            bgcolor: "#fff",
            breakInside: "avoid",
        }}
    >
        <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
        >
            <TextComponent
                value={`Person ${index + 1}`}
                size={11}
                weight={800}
                color={colors.text}
            />

            {canRemove && (
                <IconButton
                    size="small"
                    className="no-print"
                    onClick={() => removeRecipient(index)}
                    sx={{
                        color: "#D14343",
                        width: 28,
                        height: 28,
                    }}
                >
                    <Trash2 size={15} />
                </IconButton>
            )}
        </Stack>

        <Stack spacing={1}>
            <Field
                label="Name of Person / Relative"
                value={recipient.name}
                onChange={(e) =>
                    updateRecipient(index, "name", e.target.value)
                }
            />

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 1,
                }}
            >
                <Field
                    label="Relationship"
                    value={recipient.relationship}
                    onChange={(e) =>
                        updateRecipient(index, "relationship", e.target.value)
                    }
                />

                <Field
                    label="Signature"
                    value={recipient.signature}
                    onChange={(e) =>
                        updateRecipient(index, "signature", e.target.value)
                    }
                />
            </Box>
        </Stack>
    </Box>
);

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const PatientEducationForm = ({
    item = {},
    onBack,
    onSave,
    initialData,
}) => {
    const [form, setForm] = useState(() => ({
        ...initialForm,
        ...initialData,
        languagePreference: initialData?.languagePreference ?? [],
        educationMethod: initialData?.educationMethod ?? [],
        educationTopics:
            initialData?.educationTopics ?? initialForm.educationTopics,
        educationRecipients:
            initialData?.educationRecipients ?? initialForm.educationRecipients,
    }));

    const update = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const updateTopic = (index, key, value) => {
        setForm((prev) => ({
            ...prev,
            educationTopics: prev.educationTopics.map((topic, i) => {
                if (i !== index) return topic;

                return {
                    ...topic,
                    [key]: value,
                    ...(key === "provided" && value
                        ? { notApplicable: false }
                        : {}),
                    ...(key === "notApplicable" && value
                        ? { provided: false }
                        : {}),
                };
            }),
        }));
    };

    const updateRecipient = (index, key, value) => {
        setForm((prev) => ({
            ...prev,
            educationRecipients: prev.educationRecipients.map((recipient, i) =>
                i === index
                    ? { ...recipient, [key]: value }
                    : recipient
            ),
        }));
    };

    const addRecipient = () => {
        setForm((prev) => ({
            ...prev,
            educationRecipients: [
                ...prev.educationRecipients,
                { name: "", relationship: "", signature: "" },
            ],
        }));
    };

    const removeRecipient = (index) => {
        setForm((prev) => ({
            ...prev,
            educationRecipients: prev.educationRecipients.filter(
                (_, i) => i !== index
            ),
        }));
    };

    const handleSave = () => {
        onSave?.({
            ...form,
            patientIpNo: item?.ip_no,
            patientNo: item?.pt_no,
            patientName: item?.ptc_ptname,
            assessmentType: "PATIENT_EDUCATION",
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
                            value="Patient Education"
                            size={13}
                            weight={800}
                            color={colors.text}
                        />
                        <TextComponent
                            value="Patient and Family Education Form"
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
                            value="DIETITIAN"
                            size={9}
                            weight={800}
                            color={colors.primary}
                        />
                    </Box>
                </Stack>
            </Box>

            {/* FORM CONTENT */}

            <Box
                className="patient-education-print-page"
                sx={{ p: 1.2 }}
            >
                <PatientDetails item={item} />

                {/* BASIC ASSESSMENT */}

                <Section
                    title="Basic Assessment Details"
                    subtitle="Diagnosis, procedure and allergy"
                    icon={ClipboardList}
                >
                    <Field
                        label="Diagnosis"
                        value={form.diagnosis}
                        onChange={(e) => update("diagnosis", e.target.value)}
                    />

                    <Field
                        label="Procedure / Surgery"
                        value={form.procedureSurgery}
                        onChange={(e) =>
                            update("procedureSurgery", e.target.value)
                        }
                    />

                    <Field
                        label="Allergy"
                        value={form.allergy}
                        onChange={(e) => update("allergy", e.target.value)}
                    />
                </Section>

                {/* LANGUAGE AND EDUCATION METHOD */}

                <Section
                    title="Language & Education Method"
                    subtitle="Communication preference and teaching method"
                    icon={Languages}
                >
                    <Choices
                        label="Language Preference"
                        options={["English", "Malayalam", "Other"]}
                        value={form.languagePreference}
                        onChange={(value) => {
                            update("languagePreference", value);

                            if (!value.includes("Other")) {
                                update("otherLanguage", "");
                            }
                        }}
                    />

                    {form.languagePreference.includes("Other") && (
                        <Field
                            label="Specify Language"
                            value={form.otherLanguage}
                            onChange={(e) =>
                                update("otherLanguage", e.target.value)
                            }
                        />
                    )}

                    <Divider sx={{ borderColor: colors.border }} />

                    <Choices
                        label="Method of Education"
                        options={[
                            "Demonstration",
                            "Verbal Explanation",
                            "Leaflet / Pamphlet",
                        ]}
                        value={form.educationMethod}
                        onChange={(value) =>
                            update("educationMethod", value)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Field
                        label="Need / Reason for Education"
                        value={form.educationReason}
                        onChange={(e) =>
                            update("educationReason", e.target.value)
                        }
                        multiline
                        rows={3}
                    />
                </Section>

                {/* DETAILS OF EDUCATION */}

                <Section
                    title="Details of Education"
                    subtitle="Mark topics provided to the patient"
                    icon={CheckCircle2}
                >
                    {form.educationTopics.map((topic, index) => (
                        <EducationTopicCard
                            key={topic.topic}
                            topic={topic}
                            index={index}
                            updateTopic={updateTopic}
                        />
                    ))}
                </Section>

                {/* DIET EDUCATION */}

                <Section
                    title="Diet Education"
                    subtitle="Education and instructions provided"
                    icon={BookOpen}
                >
                    <Field
                        label="Diet Education"
                        value={form.dietEducation}
                        onChange={(e) =>
                            update("dietEducation", e.target.value)
                        }
                        multiline
                        rows={5}
                    />

                    <Field
                        label="Education Material Provided (Leaflet / Pamphlet)"
                        value={form.educationMaterial}
                        onChange={(e) =>
                            update("educationMaterial", e.target.value)
                        }
                        multiline
                        rows={3}
                    />
                </Section>

                {/* EDUCATION RECIPIENTS */}

                <Section
                    title="Education Given To"
                    subtitle={`${form.educationRecipients.length} recipient(s)`}
                    icon={Users}
                >
                    {form.educationRecipients.map((recipient, index) => (
                        <RecipientCard
                            key={index}
                            recipient={recipient}
                            index={index}
                            updateRecipient={updateRecipient}
                            removeRecipient={removeRecipient}
                            canRemove={form.educationRecipients.length > 1}
                        />
                    ))}

                    <Button
                        fullWidth
                        variant="outlined"
                        size="small"
                        className="no-print"
                        startIcon={<Plus size={15} />}
                        onClick={addRecipient}
                        sx={{
                            minHeight: 40,
                            borderRadius: 2,
                            borderColor: colors.primary,
                            color: colors.primary,
                            fontSize: 10,
                            fontWeight: 700,
                            textTransform: "none",
                            "&:hover": {
                                borderColor: colors.primary,
                                bgcolor: colors.light,
                            },
                        }}
                    >
                        Add Person
                    </Button>
                </Section>

                {/* EDUCATION GIVEN BY */}

                <Section
                    title="Education Given By"
                    subtitle="Dietitian and assessment details"
                    icon={UserRound}
                >
                    <Field
                        label="Staff Name"
                        value={form.staffName}
                        onChange={(e) => update("staffName", e.target.value)}
                    />

                    <Field
                        label="Designation"
                        value={form.staffDesignation}
                        onChange={(e) =>
                            update("staffDesignation", e.target.value)
                        }
                    />

                    <Field
                        label="Signature"
                        value={form.staffSignature}
                        onChange={(e) =>
                            update("staffSignature", e.target.value)
                        }
                    />

                    <Divider sx={{ borderColor: colors.border }} />

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: 1,
                        }}
                    >
                        <Field
                            label="Assessment Date"
                            type="date"
                            value={form.assessmentDate}
                            onChange={(e) =>
                                update("assessmentDate", e.target.value)
                            }
                        />

                        <Field
                            label="Assessment Time"
                            placeholder="HH:MM"
                            value={form.assessmentTime}
                            onChange={(e) =>
                                update("assessmentTime", e.target.value)
                            }
                        />
                    </Box>

                    <Choices
                        label="Time Period"
                        options={["AM", "PM"]}
                        value={[form.timePeriod]}
                        onChange={(value) =>
                            update("timePeriod", value[0] || "")
                        }
                    />
                </Section>

                <TextComponent
                    value="TMCH/IPD/PFE/24(b) · 06/2025_Ver01"
                    size={9}
                    color={colors.muted}
                    textAlign="center"
                    mt={1}
                    mb={2}
                />
            </Box>

            {/* STICKY BOTTOM ACTIONS */}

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

                        .patient-education-print-page,
                        .patient-education-print-page * {
                            visibility: visible !important;
                        }

                        .patient-education-print-page {
                            position: absolute !important;
                            top: 0 !important;
                            left: 0 !important;
                            width: 100% !important;
                            max-width: none !important;
                            margin: 0 !important;
                            padding: 0 !important;
                            background: #fff !important;
                        }

                        .no-print {
                            display: none !important;
                        }

                        .MuiPaper-root {
                            box-shadow: none !important;
                            break-inside: avoid;
                        }

                        input,
                        textarea {
                            color: #000 !important;
                        }

                        .MuiOutlinedInput-notchedOutline {
                            border-color: #bbb !important;
                        }

                        * {
                            -webkit-print-color-adjust: exact !important;
                            print-color-adjust: exact !important;
                        }
                    }
                `}
            </style>
        </Box>
    );
};

export default memo(PatientEducationForm);