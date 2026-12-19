
import React, { memo, Suspense, useState } from "react";

import {
    Box,
    Paper,
    Stack,
    Typography,
    TextField,
    Button,
    Divider,
} from "@mui/material";

import {
    CalendarDays,
    Clock3,
    Utensils,
    ClipboardList,
    Plus,
    FileText,
    History,
    ListPlus,
} from "lucide-react";
import { formatDate } from "../../../CommonData/Common";
import DietEntryTabs from "../Component/DietEntryTabs";
import DietEntryTabsSkeleton from "../SkeletonLoadingComponent/DietEntryTabsSkeleton";
import DietIntakeForm from "../Component/DietIntakeForm";
import DietIntakeFormSkeleton from "../SkeletonLoadingComponent/DietIntakeFormSkeleton";
import DietIntakeHistory from "../Component/DietIntakeHistory";

const getToday = () => {
    const date = new Date();
    const offset = date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000)
        .toISOString()
        .slice(0, 10);
};



const DietEntry = ({ colors }) => {
    const [activeTab, setActiveTab] = useState("ENTRY");

    const [date, setDate] = useState(getToday());
    const [time, setTime] = useState("08:00");

    const [prescription, setPrescription] = useState("");
    const [actualIntake, setActualIntake] = useState("");
    const [remarks, setRemarks] = useState("");

    const [records, setRecords] = useState([]);

    const handleAddRecord = () => {
        if (
            !date ||
            !time ||
            !prescription.trim() ||
            !actualIntake.trim()
        ) {
            return;
        }

        const newRecord = {
            id: Date.now(),
            date,
            time,
            prescription: prescription.trim(),
            actualIntake: actualIntake.trim(),
            remarks: remarks.trim(),
        };

        setRecords((prev) => [newRecord, ...prev]);

        // Clear form
        setPrescription("");
        setActualIntake("");
        setRemarks("");
        setDate(getToday());
        setTime("08:00");

        // Open history after adding
        setActiveTab("HISTORY");
    };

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

    const tabs = [
        {
            id: "ENTRY",
            label: "Add Intake",
            icon: ListPlus,
        },
        {
            id: "HISTORY",
            label: "Intake History",
            icon: History,
        },
    ];

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: 1150,
                mx: "auto",
                p: 1,
                boxSizing: "border-box",
            }}>
            {/* Tabs */}
            <Suspense fallback={<DietEntryTabsSkeleton />}>
                <DietEntryTabs
                    tabs={tabs}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    colors={colors}
                />
            </Suspense>

            {/* ADD INTAKE TAB */}
            {activeTab === "ENTRY" && (
                <Suspense fallback={<DietIntakeFormSkeleton />}>
                    <DietIntakeForm
                        colors={colors}
                        date={date}
                        setDate={setDate}
                        time={time}
                        setTime={setTime}
                        prescription={prescription}
                        setPrescription={setPrescription}
                        actualIntake={actualIntake}
                        setActualIntake={setActualIntake}
                        remarks={remarks}
                        setRemarks={setRemarks}
                        handleAddRecord={handleAddRecord}
                    />
                </Suspense>
            )}

            {/* HISTORY TAB */}
            {activeTab === "HISTORY" && (
                <DietIntakeHistory
                    colors={colors}
                    records={records}
                    formatDate={formatDate}
                    setActiveTab={setActiveTab}
                />
            )}
        </Box>
    );
};

export default memo(DietEntry);
