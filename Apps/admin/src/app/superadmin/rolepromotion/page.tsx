
"use client";
import ReusableTable, { Column } from "@/components/common/ReuableTable";
import useUserStore from "@/store/useUserStore";
import { useState } from "react";
import RolePromotionModal from "@/components/RolePromotionModal";
import { User } from "@/store/useUserStore";
import useAlertStore from "@/store/useAlertStore";
import { useRouter } from "next/navigation";
export default function RolePromotionPage() {
    const { users, setUsers } = useUserStore()
    const { setAlert } = useAlertStore()
    const router = useRouter();
    const columns: Column<User>[] = [
        { key: "_id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "role", label: "Role" },
    ];

    const [open, setOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User>();
    const onClickPromote = async (user: User) => {
        console.log(user);
        setSelectedUser(user);
        setOpen(true);
    }
    const handleConfirm = async (newRole: "USER" | "ADMIN" | "SUPERADMIN") => {
        const res = await fetch(`http://localhost:7777/api/users/${selectedUser?._id}/role`, {
            method: "PUT",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role: newRole }),
        });
        let data;
        if (!res.ok) {
            data = await res.json();
            setAlert({
                status: true,
                message: data.message,
                severity: "error"
            });
            try {
                const res = await fetch("http://localhost:7777/api/users", {
                    credentials: "include",
                });
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data.users);
                    console.log("users:", data.users);
                }
            } catch (err) {
                console.log("Failed to fetch users", err);
            }
        } else {
            data = await res.json();
            setAlert({
                status: true,
                message: data.message,
                severity: "success"
            });
        }


    }


    return (
        <>
            <ReusableTable<User> data={users} columns={columns} onClickPromote={onClickPromote} />;
            <RolePromotionModal
                open={open}
                onClose={() => setOpen(false)}
                currentRole={selectedUser?.role || "USER"}
                userName={selectedUser?.name}
                onConfirm={handleConfirm}
            />
        </>
    );
}