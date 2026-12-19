

import React, { memo, useMemo, useState } from "react";
import { useNursingStationMaster } from "../../CommonData/UseQuery";
import LoginEmployeeHeader from "../../components/LoginEmployeeHeader";
import { Box } from "@mui/joy";
import SearchComponent from "../../components/SearchComponent";
import NursingStationListSkeleton from "../../components/NursingStationListSkeleton";
import NursingStationList from "../Home/NursingStationList";
import DietitianNursingStation from "./DietitianNursingStation";

const DieticainHomePage = () => {
    const [seachVal, setSearchVal] = useState("");

    const {
        data: NURSING_STATIONS = [],
        isLoading,
    } = useNursingStationMaster();

    const filteredStations = useMemo(() => {
        const search = seachVal.trim().toLowerCase();

        if (!search) return NURSING_STATIONS;

        return NURSING_STATIONS.filter((station) => {
            // Search nursing station name
            const stationName =
                station?.fb_ns_name?.toLowerCase() || "";

            // Parse diet JSON
            let diets = [];

            try {
                diets = Array.isArray(station?.diets)
                    ? station.diets
                    : JSON.parse(station?.diets || "[]");
            } catch (error) {
                diets = [];
            }

            // Search diet names
            const matchesDiet = diets.some((diet) =>
                diet?.diet_name?.toLowerCase().includes(search)
            );

            return (
                stationName.includes(search) ||
                matchesDiet
            );
        });
    }, [seachVal, NURSING_STATIONS]);

    return (
        <Box sx={{ width: "100%" }}>
            <LoginEmployeeHeader />

            <SearchComponent
                value={seachVal}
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
                    pb: 1,
                }}
            >
                {isLoading ? (
                    <NursingStationListSkeleton count={6} />
                ) : (
                    <DietitianNursingStation station={filteredStations} />

                )}
            </Box>
        </Box>
    );
};

export default memo(DieticainHomePage);
