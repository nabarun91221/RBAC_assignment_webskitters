"use client";

import Link from "next/link";
import { format } from "date-fns";

interface BlogCardProps {
  blog: {
    _id: string;
    title: string;
    author: string;
    cover: string;
    createdAt: string;
    isApproved: boolean;
    isPublished: boolean;
  };
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link
      href={`/blogs/${blog._id}`}
      className="group block h-full"
    >
      <article className="h-full mb-16 border-2 p-1.5 flex flex-col">

        {/* Cover Image */}
        {blog.cover && (
          <div className="overflow-hidden rounded-xl mb-6">
            <img
              src={blog.cover}
              alt={blog.title}
              className="w-full h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}

        {/* Meta */}
        <div className="text-xs tracking-widest uppercase text-gray-500 mb-3 flex gap-3">
          <span>{blog.author}</span>
          <span>•</span>
          <span>{format(new Date(blog.createdAt), "dd MMM yyyy")}</span>
        </div>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-serif font-medium leading-tight text-gray-900 group-hover:underline flex-grow line-clamp-3">
          {blog.title}
        </h2>

      </article>
    </Link>
  );
}