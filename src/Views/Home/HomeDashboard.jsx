
import React, { memo, useMemo, useCallback } from "react";

import {
    Box,
    Container,
    Typography,
    Card,
    Stack,
    Divider,
    Chip,
    Avatar,
    IconButton,
    Tooltip,
} from "@mui/material";

import {
    WavingHandRounded,
    BusinessRounded,
    BadgeRounded,
    GridViewRounded,
    NotificationsNoneRounded,
    DashboardRounded,
    WorkspacesRounded,
    LogoutRounded,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


import { DEPARTMENTS } from "../../CommonData/Common";
import { useLoggedInEmployeeDetails } from "../../CommonData/UseQuery";
import { EmpauthId } from "../Constant/Constant";
import DepartmentGrid from "./DepartmentGrid";
import { axioslogin } from "../../Axios/axios";


const HomeDashboard = () => {

    const navigate = useNavigate();
    const id = EmpauthId();

    const {
        data: LoggedinEmployeees,
        isLoading,
    } = useLoggedInEmployeeDetails(id);


    const employee = useMemo(() => {
        if (Array.isArray(LoggedinEmployeees)) {
            return LoggedinEmployeees[0] || {};
        }

        return LoggedinEmployeees?.data?.[0] ||
            LoggedinEmployeees?.data ||
            LoggedinEmployeees ||
            {};
    }, [LoggedinEmployeees]);


    const employeeName = employee?.em_name || "Employee";
    const designation = employee?.desg_name || "Team Member";
    const departmentName = employee?.dept_name || "Department";
    const sections = employee?.sec_name || "Section";

    const employeeInitials = employeeName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase();


    // LOGOUT FUNCTION
    const handleLogout = useCallback(async () => {

        try {

            const userSlno = localStorage.getItem("app_auth");

            if (!userSlno) {
                toast.error("User authentication not found");
                return;
            }

            const authData = JSON.parse(userSlno);
            const userId = atob(authData?.authNo || "");

            if (!userId) {
                toast.error("Invalid user authentication");
                return;
            }

            const res = await axioslogin.get(`/user/logout/${userId}`);

            if (res) {

                localStorage.removeItem("app_auth");

                toast.success(
                    "You have been successfully logged out",
                    {
                        position: "top-center",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "light",
                    }
                );

                setTimeout(() => {
                    navigate("/");
                }, 1000);

            }

        } catch (error) {

            console.error("Logout failed:", error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to logout. Please try again.",
                {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "light",
                }
            );

        }

    }, [navigate]);


    const handleDepartmentNavigation = (department) => {
        if (department?.path) {
            navigate(department.path);
        }
    };


    return (

        <Box
            sx={{
                minHeight: "100vh",
                overflowX: "hidden",
                background: "#F3F5FA",
            }}
        >

            {/* BACKGROUND DECORATION */}

            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: { xs: 300, md: 370 },
                    background: `
                        radial-gradient(circle at 85% 15%, rgba(222, 89, 243, 0.45), transparent 35%),
                        radial-gradient(circle at 10% 80%, rgba(252, 70, 252, 0.35), transparent 40%),
                        linear-gradient(120deg, #632f6e 0%, #9d50c3 55%, #e4a3e5 100%)
                    `,
                    borderRadius: {
                        xs: "0 0 30px 30px",
                        md: "0 0 45px 45px",
                    },
                    zIndex: 0,
                }}
            />

            <Container
                maxWidth="lg"
                sx={{
                    position: "relative",
                    zIndex: 1,
                    px: { xs: 2, sm: 3 },
                }}
            >

                {/* HEADER */}

                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                        pt: { xs: 2, md: 3 },
                    }}
                >

                    <Stack direction="row" alignItems="center" spacing={1.2}>

                        <Box
                            sx={{
                                width: 39,
                                height: 39,
                                borderRadius: 2,
                                background: "rgba(255,255,255,0.16)",
                                border: "1px solid rgba(255,255,255,0.24)",
                                backdropFilter: "blur(12px)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <DashboardRounded
                                sx={{ color: "#FFFFFF", fontSize: 23 }}
                            />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    color: "#FFFFFF",
                                    fontWeight: 800,
                                    fontSize: 14,
                                    letterSpacing: 0.5,
                                }}
                            >
                                WORKSPACE
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#C8D2EB",
                                    fontSize: 9,
                                    letterSpacing: 1.4,
                                    fontWeight: 600,
                                }}
                            >
                                EMPLOYEE PORTAL
                            </Typography>
                        </Box>

                    </Stack>


                    {/* HEADER ACTIONS */}

                    <Stack direction="row" alignItems="center" spacing={1}>

                        <Tooltip title="Notifications">
                            <IconButton
                                sx={{
                                    color: "#FFFFFF",
                                    background: "rgba(255,255,255,0.12)",
                                    border: "1px solid rgba(255,255,255,0.18)",
                                    "&:hover": {
                                        background: "rgba(255,255,255,0.2)",
                                    },
                                }}
                            >
                                <NotificationsNoneRounded />
                            </IconButton>
                        </Tooltip>

                        <Avatar
                            sx={{
                                width: 38,
                                height: 38,
                                bgcolor: "#FFFFFF",
                                color: "#51478D",
                                fontSize: 13,
                                fontWeight: 800,
                                border: "2px solid rgba(255,255,255,0.5)",
                            }}
                        >
                            {employeeInitials || "EM"}
                        </Avatar>

                        {/* LOGOUT BUTTON */}

                        <Tooltip title="Logout">
                            <IconButton
                                onClick={handleLogout}
                                aria-label="Logout"
                                sx={{
                                    width: 38,
                                    height: 38,
                                    color: "#FFFFFF",
                                    background: "rgba(255,255,255,0.12)",
                                    border: "1px solid rgba(255,255,255,0.22)",
                                    transition: "all 0.25s ease",

                                    "&:hover": {
                                        background: "#FFFFFF",
                                        color: "#D94C65",
                                        transform: "translateY(-2px)",
                                        boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
                                    },
                                }}
                            >
                                <LogoutRounded fontSize="small" />
                            </IconButton>
                        </Tooltip>

                    </Stack>

                </Stack>


                {/* WELCOME SECTION */}

                <Box
                    sx={{
                        pt: { xs: 4, md: 6 },
                        pb: { xs: 5, md: 7 },
                    }}
                >

                    <Chip
                        icon={
                            <WorkspacesRounded
                                sx={{ color: "#E3D8FF !important" }}
                            />
                        }
                        label="YOUR WORKSPACE"
                        sx={{
                            color: "#F1EAFE",
                            fontWeight: 700,
                            fontSize: 10,
                            letterSpacing: 1,
                            bgcolor: "rgba(255,255,255,0.12)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            "& .MuiChip-icon": {
                                fontSize: 16,
                            },
                        }}
                    />

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mt: 2 }}
                    >

                        <Typography
                            sx={{
                                color: "#FFFFFF",
                                fontSize: {
                                    xs: 25,
                                    sm: 31,
                                    md: 38,
                                },
                                fontWeight: 800,
                                letterSpacing: -0.8,
                                lineHeight: 1.25,
                            }}
                        >
                            Hello, {employeeName.split(" ")[0]}
                        </Typography>

                        <WavingHandRounded
                            sx={{
                                color: "#FFD77B",
                                fontSize: { xs: 25, md: 31 },
                                display: "inline-block",
                                transformOrigin: "70% 70%",
                                animation: "wave 1.8s ease-in-out infinite",
                                "@keyframes wave": {
                                    "0%": { transform: "rotate(0deg)" },
                                    "10%": { transform: "rotate(14deg)" },
                                    "20%": { transform: "rotate(-8deg)" },
                                    "30%": { transform: "rotate(14deg)" },
                                    "40%": { transform: "rotate(-4deg)" },
                                    "50%": { transform: "rotate(10deg)" },
                                    "60%": { transform: "rotate(0deg)" },
                                    "100%": { transform: "rotate(0deg)" },
                                },
                            }}
                        />

                    </Stack>

                    <Typography
                        sx={{
                            color: "#D1D8EE",
                            fontSize: { xs: 12, md: 14 },
                            mt: 1,
                            maxWidth: 450,
                            lineHeight: 1.7,
                        }}
                    >
                        Welcome back! Select your workspace and
                        continue your work.
                    </Typography>

                </Box>


                {/* EMPLOYEE PROFILE CARD */}

                <Card
                    elevation={0}
                    sx={{
                        p: { xs: 2, sm: 2.5 },
                        borderRadius: { xs: 3, md: 4 },
                        background: "rgba(255,255,255,0.91)",
                        backdropFilter: "blur(24px)",
                        border: "1px solid rgba(255,255,255,0.8)",
                        boxShadow: "0 15px 40px rgba(28,40,80,0.09)",
                    }}
                >

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                    >

                        <Avatar
                            sx={{
                                width: { xs: 48, md: 56 },
                                height: { xs: 48, md: 56 },
                                background: "linear-gradient(135deg,#526EDB,#9B70D8)",
                                color: "#FFFFFF",
                                fontWeight: 800,
                            }}
                        >
                            {employeeInitials || "EM"}
                        </Avatar>

                        <Box sx={{ flex: 1, minWidth: 0 }}>

                            <Typography
                                sx={{
                                    fontSize: 9,
                                    color: "#8992A5",
                                    fontWeight: 800,
                                    letterSpacing: 1.1,
                                }}
                            >
                                EMPLOYEE PROFILE
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: { xs: 14, md: 17 },
                                    fontWeight: 800,
                                    color: "#24324A",
                                    mt: 0.3,
                                }}
                                noWrap
                            >
                                {isLoading
                                    ? "Loading employee..."
                                    : employeeName}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 9,
                                    color: "#748197",
                                    mt: 0.3,
                                }}
                            >
                                {designation}
                            </Typography>

                        </Box>

                        <Chip
                            label="Active"
                            size="small"
                            sx={{
                                bgcolor: "#E7F7EF",
                                color: "#208452",
                                fontSize: 10,
                                fontWeight: 800,
                                height: 25,
                            }}
                        />

                    </Stack>


                    <Divider sx={{ my: 2, borderColor: "#EDF0F5" }} />


                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr 1fr",
                                sm: "repeat(2,1fr)",
                            },
                            gap: 2,
                        }}
                    >

                        <Stack direction="row" spacing={1} alignItems="center">

                            <Box
                                sx={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: 2,
                                    bgcolor: "#EEF1FF",
                                    display: "grid",
                                    placeItems: "center",
                                }}
                            >
                                <BusinessRounded
                                    sx={{ color: "#6473C5", fontSize: 18 }}
                                />
                            </Box>

                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    sx={{ color: "#98A0B0", fontSize: 9 }}
                                >
                                    DEPARTMENT
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#34425A",
                                        fontSize: 9,
                                        fontWeight: 800,
                                    }}
                                    noWrap
                                >
                                    {departmentName}
                                </Typography>
                            </Box>

                        </Stack>


                        <Stack direction="row" spacing={1} alignItems="center">

                            <Box
                                sx={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: 2,
                                    bgcolor: "#F4EDFF",
                                    display: "grid",
                                    placeItems: "center",
                                }}
                            >
                                <BadgeRounded
                                    sx={{ color: "#9467C9", fontSize: 18 }}
                                />
                            </Box>

                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    sx={{ color: "#98A0B0", fontSize: 9 }}
                                >
                                    SECTION
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#34425A",
                                        fontSize: 9,
                                        fontWeight: 800,
                                    }}
                                    noWrap
                                >
                                    {sections}
                                </Typography>
                            </Box>

                        </Stack>

                    </Box>

                </Card>


                {/* WORKSPACE HEADING */}

                <Box sx={{ mt: 4, mb: 2.5 }}>

                    <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >

                        <Box>

                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >

                                <GridViewRounded
                                    sx={{
                                        fontSize: 21,
                                        color: "#354C7E",
                                    }}
                                />

                                <Typography
                                    sx={{
                                        fontSize: { xs: 18, md: 22 },
                                        fontWeight: 800,
                                        color: "#25334B",
                                    }}
                                >
                                    Workspaces
                                </Typography>

                            </Stack>

                            <Typography
                                sx={{
                                    color: "#8993A4",
                                    fontSize: 11,
                                    mt: 0.6,
                                }}
                            >
                                Choose where you want to work.
                            </Typography>

                        </Box>


                        <Chip
                            label={`${DEPARTMENTS?.length || 0} Available`}
                            size="small"
                            sx={{
                                bgcolor: "#E9EDFA",
                                color: "#5366A9",
                                fontWeight: 800,
                                fontSize: 10,
                            }}
                        />

                    </Stack>

                </Box>


                {/* WORKSPACE CARDS */}

                <DepartmentGrid
                    departments={DEPARTMENTS}
                    onDepartmentClick={handleDepartmentNavigation}
                />


                {/* FOOTER */}

                <Box
                    sx={{
                        mt: 4,
                        pt: 2,
                        pb: 2,
                        borderTop: "1px solid #E1E5EE",
                    }}
                >

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={1}
                    >

                        <Typography
                            sx={{
                                fontSize: 10,
                                color: "#9AA3B2",
                            }}
                        >
                            © Employee Workspace Portal
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 10,
                                color: "#9AA3B2",
                            }}
                        >
                            Select a workspace to continue
                        </Typography>

                    </Stack>

                </Box>

            </Container>

        </Box>
    );
};

export default memo(HomeDashboard);
