"use client"
import React from 'react'
import BlogCard from '@/components/blog/card'
import useBlogsStore from '@/store/useBlogsStore'
import Link from 'next/link'
const Blogs = () => {
  const {blogs}=useBlogsStore()
  return (
    <div>
      {blogs?.map((blog) => (
        <Link key={blog._id} href={`/superadmin/blogs/${blog._id}`}>
          <BlogCard {...blog} />
        </Link>
        
      ))}
    </div>
  )
}

export default Blogs