"use client";

import { useState } from "react";
import { Grid, Box, Card, Typography, TextField, Button, Stack, CircularProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import PageContainer from "@/components/PageContainer";
import Logo from "@/components/Logo";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";


const VerifyOtp = () => {

    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email");
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!email) {
            router.push("/authentication/register");
        }
    }, [email]);


    const handleVerify = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `http://localhost:7777/api/verify/otp/${email}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ otp }),
                }
            );

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            router.push("/authentication/login");

        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <PageContainer title="Verify OTP" description="OTP Verification Page">
            <Box
                sx={{
                    position: "relative",
                    "&:before": {
                        content: '""',
                        background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
                        backgroundSize: "400% 400%",
                        animation: "gradient 15s ease infinite",
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        opacity: "0.3",
                    },
                }}
            >
                <Grid container justifyContent="center" sx={{ height: "100vh" }}>
                    <Grid
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        size={{ xs: 12, sm: 12, lg: 4 }}
                    >
                        <Card elevation={9} sx={{ p: 4, zIndex: 1, width: "100%", maxWidth: 500 }}>

                            <Box display="flex" justifyContent="center">
                                <Logo />
                            </Box>

                            <Stack spacing={3} mt={3}>
                                <Typography textAlign="center" color="textSecondary">
                                    OTP sent to {email}
                                </Typography>
                                <Typography variant="h5" textAlign="center">
                                    Verify Your Email
                                </Typography>

                                <Typography variant="body2" textAlign="center" color="textSecondary">
                                    Enter the OTP sent to your email
                                </Typography>

                                <TextField
                                    label="OTP"
                                    fullWidth
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                />

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={handleVerify}
                                    disabled={loading}
                                    sx={{ position: "relative" }}
                                >
                                    {loading ? (
                                        <CircularProgress size={24} color="inherit" />
                                    ) : (
                                        "Verify OTP"
                                    )}
                                </Button>

                            </Stack>

                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </PageContainer>
    );
};

export default VerifyOtp;