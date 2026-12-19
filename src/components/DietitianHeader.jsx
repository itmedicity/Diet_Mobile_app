
import React, { memo, useCallback, useMemo, useState } from "react";
import {
    Box,
    Drawer,
    Typography,
    Button,
    IconButton,
    Divider,
} from "@mui/joy";
import { Leaf, UserRound, LogOut, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

import LiveClock from "./LiveClock";
import { getLoggedEmpDetail } from "../CommonData/CommonFun";
import { EmpauthId } from "../Views/Constant/Constant";
import { axioslogin } from "../Axios/axios";

const DietitianHeader = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const id = EmpauthId();

    const { data: employeeDetails } = useQuery({
        queryKey: ["loggedempdetail", id],
        queryFn: () => getLoggedEmpDetail(id),
        enabled: !!id,
        staleTime: Infinity,
    });

    const employee = useMemo(
        () => employeeDetails?.[0] || {},
        [employeeDetails]
    );

    const { em_name, desg_name } = employee;

    const toggleDrawer = useCallback(() => {
        setOpen((prev) => !prev);
    }, []);

    const handleLogout = useCallback(async () => {
        try {
            setLoggingOut(true);

            const userSlno = localStorage.getItem("app_auth");

            if (!userSlno) {
                navigate("/");
                return;
            }

            const userId = atob(JSON.parse(userSlno)?.authNo);

            if (!userId) {
                navigate("/");
                return;
            }

            await axioslogin.get(`/user/logout/${userId}`);

            localStorage.removeItem("app_auth");

            toast.success("Successfully logged out");

            setOpen(false);
            navigate("/");
        } catch (error) {
            toast.error("Unable to logout. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    }, [navigate]);

    return (
        <>
            <Box
                sx={{
                    height: 56,
                    px: 2,
                    position: "sticky",
                    top: 0,
                    zIndex: 1100,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    bgcolor: "background.surface",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}
            >
                {/* Left section */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        minWidth: 0,
                    }}
                >
                    <Box
                        sx={{
                            width: 34,
                            height: 34,
                            borderRadius: "10px",
                            bgcolor: "success.softBg",
                            color: "success.700",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <Leaf size={19} />
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                        <Typography
                            level="title-sm"
                            sx={{ fontWeight: 700, lineHeight: 1.2 }}
                        >
                            Dietitian
                        </Typography>
                        <Typography
                            level="body-xs"
                            sx={{ color: "text.tertiary" }}
                        >
                            Nutrition Management
                        </Typography>
                    </Box>
                </Box>

                {/* Right section */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexShrink: 0,
                    }}
                >
                    <Box sx={{ display: { xs: "none", sm: "block" } }}>
                        <LiveClock />
                    </Box>

                    <IconButton
                        variant="soft"
                        color="neutral"
                        size="sm"
                        onClick={toggleDrawer}
                        sx={{
                            borderRadius: "50%",
                            width: 26,
                            height: 26,
                        }}
                    >
                        <UserRound size={19} />
                    </IconButton>
                </Box>
            </Box>

            {/* Employee drawer */}
            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                size="sm"
                slotProps={{
                    content: {
                        sx: {
                            width: 300,
                            p: 2.5,
                        },
                    },
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 3,
                    }}
                >
                    <Typography level="title-lg">
                        My Profile
                    </Typography>

                    <IconButton
                        size="sm"
                        variant="plain"
                        color="neutral"
                        onClick={() => setOpen(false)}
                    >
                        <X size={19} />
                    </IconButton>
                </Box>

                {/* Profile information */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        p: 2,
                        borderRadius: "lg",
                        bgcolor: "background.level1",
                        mb: 2.5,
                    }}
                >
                    <Box
                        sx={{
                            width: 46,
                            height: 46,
                            borderRadius: "50%",
                            bgcolor: "success.softBg",
                            color: "success.700",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <UserRound size={23} />
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                        <Typography
                            level="title-md"
                            sx={{ fontWeight: 700 }}
                        >
                            {em_name || "Employee"}
                        </Typography>

                        <Typography
                            level="body-sm"
                            sx={{ color: "text.secondary" }}
                        >
                            {desg_name || "Dietitian"}
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Typography
                    level="body-xs"
                    sx={{
                        color: "text.tertiary",
                        mb: 1,
                        fontWeight: 600,
                        textTransform: "uppercase",
                    }}
                >
                    Account Details
                </Typography>

                <Box sx={{ py: 1 }}>
                    <Typography level="body-xs" color="neutral">
                        Employee Name
                    </Typography>
                    <Typography level="body-md">
                        {em_name || "-"}
                    </Typography>
                </Box>

                <Box sx={{ py: 1 }}>
                    <Typography level="body-xs" color="neutral">
                        Designation
                    </Typography>
                    <Typography level="body-md">
                        {desg_name || "-"}
                    </Typography>
                </Box>

                <Box sx={{ flex: 1 }} />

                <Button
                    fullWidth
                    color="danger"
                    variant="soft"
                    startDecorator={<LogOut size={17} />}
                    loading={loggingOut}
                    onClick={handleLogout}
                    sx={{ mt: 3 }}
                >
                    Logout
                </Button>
            </Drawer>
        </>
    );
};

export default memo(DietitianHeader);
