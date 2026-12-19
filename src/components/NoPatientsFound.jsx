
import React, { memo } from "react";
import { Box, Button } from "@mui/joy";

import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import TextComponent from "./TextComponent";

const NoPatientsFound = ({ onRefresh }) => {
    return (
        <Box
            sx={{
                minHeight: "40vh",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 1,
                py: 3,
            }}
        >
            {/* Animated Patient Illustration */}
            <Box
                sx={{
                    width: 170,
                    height: 145,
                    position: "relative",
                    display: "grid",
                    placeItems: "center",
                    "@keyframes floatPatient": {
                        "0%, 100%": { transform: "translateY(0px)" },
                        "50%": { transform: "translateY(-7px)" },
                    },
                    "@keyframes floatIcon": {
                        "0%, 100%": { transform: "translateY(0px) rotate(-5deg)" },
                        "50%": { transform: "translateY(-8px) rotate(5deg)" },
                    },
                    "@keyframes pulseCircle": {
                        "0%, 100%": { transform: "scale(1)", opacity: 0.5 },
                        "50%": { transform: "scale(1.08)", opacity: 0.8 },
                    },
                }}
            >
                <Box
                    sx={{
                        position: "absolute",
                        width: 112,
                        height: 112,
                        borderRadius: "50%",
                        bgcolor: "#f7edfa",
                        animation: "pulseCircle 3s ease-in-out infinite",
                    }}
                />

                {/* Patient SVG */}
                <svg
                    width="125"
                    height="125"
                    viewBox="0 0 125 125"
                    fill="none"
                    style={{
                        position: "relative",
                        zIndex: 1,
                        animation: "floatPatient 3s ease-in-out infinite",
                    }}
                >
                    {/* Body */}
                    <path
                        d="M25 108C25 83 39 72 62 72C85 72 100 83 100 108V115H25V108Z"
                        fill="#DCC1E4"
                    />

                    <path
                        d="M43 83L62 101L81 83"
                        stroke="#9B1EA9"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Neck */}
                    <path
                        d="M53 67V81C53 89 71 89 71 81V67"
                        fill="#E9B99C"
                    />

                    {/* Face */}
                    <ellipse
                        cx="62"
                        cy="47"
                        rx="24"
                        ry="27"
                        fill="#F2C9AD"
                    />

                    {/* Hair */}
                    <path
                        d="M38 47C34 27 46 15 64 17C84 17 90 31 85 48L80 36L73 29C62 37 51 38 42 36L38 47Z"
                        fill="#49314E"
                    />

                    {/* Eyes */}
                    <circle cx="53" cy="49" r="2" fill="#49314E" />
                    <circle cx="71" cy="49" r="2" fill="#49314E" />

                    {/* Smile */}
                    <path
                        d="M56 59Q62 64 68 59"
                        stroke="#A45E64"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />

                    {/* Medical badge */}
                    <circle cx="91" cy="91" r="13" fill="#FFFFFF" />
                    <circle cx="91" cy="91" r="10" fill="#9B1EA9" />
                    <path
                        d="M91 85V97M85 91H97"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Floating medical cross */}
                <Box
                    sx={{
                        position: "absolute",
                        top: 12,
                        right: 13,
                        width: 25,
                        height: 25,
                        borderRadius: "8px",
                        bgcolor: "#fff",
                        color: "#9b1ea9",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 19,
                        fontWeight: 800,
                        boxShadow: "0 3px 12px rgba(80,35,90,0.10)",
                        animation: "floatIcon 2.5s ease-in-out infinite",
                    }}
                >
                    +
                </Box>

                {/* Floating pulse */}
                <Box
                    sx={{
                        position: "absolute",
                        bottom: 17,
                        left: 8,
                        width: 27,
                        height: 27,
                        borderRadius: "9px",
                        bgcolor: "#fff",
                        display: "grid",
                        placeItems: "center",
                        color: "#16a085",
                        fontSize: 17,
                        fontWeight: 900,
                        boxShadow: "0 3px 12px rgba(80,35,90,0.10)",
                        animation: "floatIcon 3s ease-in-out infinite",
                    }}
                >
                    +
                </Box>
            </Box>

            <TextComponent
                value="No Patients Found"
                size={15}
                weight={800}
                color="#49314e"
            />

            <TextComponent
                value="No patients assigned to this nursing station."
                size={11}
                color="#89818e"
            />

            <Button
                size="sm"
                variant="soft"
                color="primary"
                startDecorator={<RefreshRoundedIcon />}
                onClick={onRefresh}
                sx={{
                    mt: 1,
                    borderRadius: "9px",
                    fontWeight: 700,
                }}
            >
                Refresh
            </Button>
        </Box>
    );
};

export default memo(NoPatientsFound);
