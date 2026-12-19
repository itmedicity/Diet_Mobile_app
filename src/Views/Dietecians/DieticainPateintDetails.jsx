import React, { lazy, memo, Suspense, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    Box,

} from "@mui/material";



import NursingStaionHeader from "../NursingStation/NursingStaionHeader";
import { useAllPatientDietMaster } from "../../CommonData/UseQuery";


import DietChangeDialog from "./Component/DietChangeDialog";

import DietitianBottomNavigation from "./Component/DietitianBottomNavigation";
import AssessmentForms from "./Pages/AssessmentForms";
import DietEntry from "./Pages/DietEntry";
import PatientDietOverviewSkeleton from "./SkeletonLoadingComponent/PatientDietOverviewSkeleton";


const PatientDietOverview = lazy(() => import("./Pages/PatientDietOverview"));

const colors = {
    primary: "#7045A5",
    light: "#F5F0FA",
    text: "#263238",
    muted: "#7B8490",
    border: "#E8EAF0",
    background: "#F7F8FA",
    green: "#16845B",
    greenLight: "#EAF7F0",
};

const DieticainPateintDetails = () => {
    const location = useLocation();
    const navigate = useNavigate()
    const { item = {}, stationname } = location.state || {};

    const { data: allDietMaster = [] } = useAllPatientDietMaster();

    const [currentDiet, setCurrentDiet] = useState(null);
    const [selectedDietId, setSelectedDietId] = useState("");
    const [editOpen, setEditOpen] = useState(false);

    // Bottom navigation
    const [activeTab, setActiveTab] = useState("PATIENT");

    const activeDiets = useMemo(
        () => allDietMaster.filter((diet) => Number(diet.is_active) === 1),
        [allDietMaster]
    );

    useEffect(() => {
        const matchedDiet = allDietMaster.find(
            (diet) => Number(diet.diet_id) === Number(item.diet_id)
        );

        setCurrentDiet(
            matchedDiet || {
                diet_id: item.diet_id,
                diet_name: item.diet_name,
                calories_per_day: item.calories_per_day,
                protein_per_day: item.protein_per_day,
                description: item.description,
                speciality_name: item.speciality_name,
            }
        );
    }, [item, allDietMaster]);

    const selectedDiet = activeDiets.find(
        (diet) => Number(diet.diet_id) === Number(selectedDietId)
    );

    const isActive = item.diet_status === "ACTIVE";

    const openEditDialog = () => {
        setSelectedDietId(String(currentDiet?.diet_id || ""));
        setEditOpen(true);
    };

    const handleDietSave = () => {
        if (!selectedDiet) return;

        setCurrentDiet(selectedDiet);
        setEditOpen(false);
    };

    return (
        <Box
            sx={{
                position: "fixed",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                bgcolor: colors.background,
                overflow: "hidden",
                zIndex: 1100,
            }}
        >
            {/* Fixed Header */}
            <Box
                sx={{
                    flex: "0 0 auto",
                    width: "100%",
                    zIndex: 1200,
                    bgcolor: "#fff",
                }}
            >
                <NursingStaionHeader
                    stationname={stationname}
                    bed={item?.fb_bdc_no}
                />
            </Box>

            {/* Scrollable Tab Content */}
            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    overflowX: "hidden",
                    pb: 11,
                }}
            >
                {/* PATIENT DETAILS TAB */}
                {activeTab === "PATIENT" && (
                    <Suspense fallback={<PatientDietOverviewSkeleton colors={colors} />}>
                        <PatientDietOverview
                            item={item}
                            isActive={isActive}
                            currentDiet={currentDiet}
                            colors={colors}
                            openEditDialog={openEditDialog}
                        />
                    </Suspense>
                )}

                {/* ASSESSMENT TAB */}
                {activeTab === "ASSESSMENT" && (
                    <AssessmentForms
                        item={item}
                        colors={colors}
                        onSelectAssessment={(type) =>
                            navigate(type, {
                                state: {
                                    item
                                },
                            })
                        }
                    />
                )}

                {/* DIET ENTRY TAB */}
                {activeTab === "DIET" && (
                    <DietEntry colors={colors} />
                )}
            </Box>

            {/* Floating Bottom Navigation */}
            <DietitianBottomNavigation
                activeTab={activeTab}
                onChange={setActiveTab}
            />

            {/* Edit Diet Dialog */}
            <DietChangeDialog
                open={editOpen}
                onClose={() => setEditOpen(false)}
                diets={activeDiets}
                currentDiet={currentDiet}
                initialRemark={item?.remarks}
                onSave={({ diet, remarks }) => {
                    setCurrentDiet(diet);
                    item.remarks = remarks;
                    setEditOpen(false);
                }}
            />
        </Box>
    );
};

export default memo(DieticainPateintDetails);