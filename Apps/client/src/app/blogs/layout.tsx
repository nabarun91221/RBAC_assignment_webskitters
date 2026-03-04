"use client"
import React, { useEffect,useState } from 'react'
import useBlogsStore from '@/store/useBlogsStore';
import PageContainer from '@/components/PageContainer';
interface Blog {
    _id: string;
    title: string;
    author: string;
    cover: string;
    createdAt: string;
    isApproved: boolean;
    isPublished: boolean
}
import Header from '@/components/shared/header/Header';
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setBlogs } = useBlogsStore();
   const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchUserBlog = async () => {
      try {
        const res = await fetch("http://localhost:7777/api/blogs", {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          let safeData: Blog[] = data.data;
          safeData=safeData.filter(d=>d.isPublished)
          setBlogs(safeData);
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
     <Header toggleMobileSidebar={() => setMobileSidebarOpen(true)} />
      {children}
    </div>
  );
}