"use client"
import React, { useEffect } from 'react'
import useUserStore from '@/store/useUserStore';
export default function RolePromotionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    const { setUsers } = useUserStore();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:7777/api/users", {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setUsers(data.users);
          console.log("users:",data.users);
        }
      } catch (err) {
        console.log("Failed to fetch users", err);
      }
    };
      fetchUsers();
  },[setUsers]);

  return (
    <div>
      {children}
    </div>
  );
}