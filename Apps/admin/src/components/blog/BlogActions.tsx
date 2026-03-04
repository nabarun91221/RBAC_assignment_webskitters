"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stack, Button } from "@mui/material";
import { IconTrash, IconFilter2Edit, IconBookUpload, IconDeselect,IconCheck } from "@tabler/icons-react";
import ConfirmDialog from "@/components/ConfirmDialog";
import useUserStore from "@/store/useUserStore";
import Link from "next/link";
export default function BlogActions({ blogId, isApproved, isPublished }: { blogId: string, isApproved: boolean, isPublished: boolean }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { user } = useUserStore();
    const handleDelete = async () => {
        try {
            setLoading(true);

            await fetch(`http://localhost:7777/api/blogs/${blogId}`, {
                method: "DELETE",
                credentials: "include",
            });

            router.push("/admin/blogs");
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };
    const handlePublish = async () => {
        try {
            setLoading(true);
            let publishedPayload = {}
            if (isPublished) {
                publishedPayload = {
                    isPublished: false
                }
            } else publishedPayload = { isPublished: true }
            await fetch(`http://localhost:7777/api/blogs/${blogId}`, {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(publishedPayload),
            });
            router.refresh();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };
    const handleApprove = async () => {
        try {
            setLoading(true);
            let approvedPayload = {}
            if (isApproved) {
                approvedPayload = {
                    isApproved: false
                }
            } else approvedPayload = { isApproved: true }
            await fetch(`http://localhost:7777/api/blogs/${blogId}`, {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(approvedPayload),
            });
            router.refresh();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    return (
        <>
            <Stack
                direction="row"
                justifyContent="flex-end"
                spacing={2}
                sx={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1300,
                    backgroundColor: "background.paper",
                    px: 3,
                    py: 1,
                    boxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
                }}
            >
                {
                    user?.role === "SUPERADMIN" && <Button
                        variant="outlined"
                        color="error"
                        startIcon={<IconTrash stroke={2} />}
                        onClick={() => setOpen(true)}
                    >
                        Delete
                    </Button>
                }

                {user?.role === "SUPERADMIN" && (
                    <Button
                        variant="contained"
                        color={isApproved ? "error" : "success"}
                        startIcon={
                            isApproved
                                ? <IconDeselect stroke={2} />
                                : <IconCheck stroke={2} />
                        }
                        onClick={handleApprove}
                    >
                        {isApproved ? "Disapprove" : "Approve"}
                    </Button>
                )}

                {user?.role === "ADMIN" && isApproved && (
                    <Button
                        variant="contained"
                        color="warning"
                        startIcon={
                            isPublished
                                ? <IconDeselect stroke={2} />
                                : <IconBookUpload stroke={2} />
                        }
                        onClick={handlePublish}
                    >
                        {isPublished ? "Unpublish" : "Publish"}
                    </Button>
                )}
                {
                    user?.role === "ADMIN" &&
                    <Link href={`/admin/blogs/${blogId}/edit`}>
                    <Button
                        variant="contained"
                        startIcon={<IconFilter2Edit stroke={2} />}
                    >
                        Edit
                    </Button>
                </Link>
                }
                
            </Stack>

            <ConfirmDialog
                open={open}
                onClose={() => setOpen(false)}
                onConfirm={handleDelete}
                title="Delete Blog"
                description="Are you sure you want to delete this blog?"
                loading={loading}
            />
        </>
    );
}