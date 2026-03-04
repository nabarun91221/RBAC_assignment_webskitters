"use client";

import { create } from "zustand";

interface Blog {
    _id: string;
    title: string;
    author?: string;
    cover: string;
    createdAt: string;
    isApproved: boolean;
    isPublished: boolean
}

interface BlogState {

    blogs: Blog[] | null;
    setBlog: (blog: Blog | null) => void;
    blog: Blog | null
    setBlogs: (blogs: Blog[] | null) => void;
}

const useBlogsStore = create<BlogState>((set) => ({
    blogs: null,

    setBlogs: (blogs) =>
        set({
            blogs,
        }),


    blog: null,

    setBlog: (blog) =>
        set({
            blog,
        }),
}));

export default useBlogsStore;