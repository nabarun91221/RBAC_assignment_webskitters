"use client"
import React, { useEffect } from 'react'
import useBlogsStore from '@/store/useBlogsStore';
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {setBlogs } = useBlogsStore();

  useEffect(() => {
    const fetchUserBlog = async () => {
      try {
        const res = await fetch("http://localhost:7777/api/blogs", {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setBlogs(data.data);
          console.log("blogs:",data.data);
        }
      } catch (err) {
        console.log("Failed to fetch user blogs", err);
      }
    };
      fetchUserBlog();
  },[setBlogs]);

  return (
    <div>
      {children}
    </div>
  );
}