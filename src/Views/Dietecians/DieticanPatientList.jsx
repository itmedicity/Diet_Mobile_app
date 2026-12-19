
import React, { memo, useMemo, useState } from "react";
import { Box } from "@mui/joy";
import { useLocation } from "react-router-dom";

import { useAllPatientDietPlan } from "../../CommonData/UseQuery";
import SearchComponent from "../../components/SearchComponent";
import NursingBedListSkeleton from "../NursingStation/Component/NursingBedListSkeleton";
import NursingBedList from "../NursingStation/NursingBedList";
import NursingStaionHeader from "../NursingStation/NursingStaionHeader";
import PatientBedList from "./PatientBedList";


const DieticanPatientList = () => {
    const location = useLocation();
    const { nsCode, nsName } = location.state || {};

    const [searchVal, setSearchVal] = useState("");

    const {
        data: allPatientDiet = [],
        refetch: fetchPatientDietPlan,
        isLoading,
    } = useAllPatientDietPlan(nsCode);

    const filteredBedDetail = useMemo(() => {
        if (!searchVal.trim()) return allPatientDiet;

        const search = searchVal.toLowerCase();

        return allPatientDiet?.filter((bed) =>
            bed?.fb_bdc_no?.toLowerCase().includes(search) ||
            bed?.ptc_ptname?.toLowerCase().includes(search)
        );
    }, [searchVal, allPatientDiet]);

    return (
        <Box sx={{ width: "100%" }}>
            <NursingStaionHeader stationname={nsName} />

            <SearchComponent
                value={searchVal}
                onChange={setSearchVal}
            />

            <Box
                sx={{
                    width: "100%",
                    mt: 8,
                    minHeight: 400,
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                }}
            >
                {isLoading ? (
                    <NursingBedListSkeleton count={6} />
                ) : (
                    <PatientBedList
                        beds={filteredBedDetail}
                        Refech={fetchPatientDietPlan}
                        stationname={nsName}
                        isLoading={isLoading}
                    />
                )}
            </Box>
        </Box>
    );
};

export default memo(DieticanPatientList);
