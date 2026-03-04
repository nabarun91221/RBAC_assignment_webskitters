"use client"
import React from 'react'
import BlogCard from '@/components/BlogCard'
import useBlogsStore from '@/store/useBlogsStore'
import Link from 'next/link'
const Blogs = () => {
  const {blogs}=useBlogsStore()
  return (
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 m-4">
  {blogs?.map((blog) => (
    <BlogCard key={blog._id} blog={blog} />
  ))}
</div>
  )
}

export default Blogs