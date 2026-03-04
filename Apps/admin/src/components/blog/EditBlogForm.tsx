"use client";

import { useState } from "react";
import BlogEditor from "@/components/createblog/BlogEditor";
import useAlertStore from "@/store/useAlertStore";
import { useRouter } from "next/navigation";
export default function EditBlogForm({ blog }: any) {
  const [content, setContent] = useState(blog.content);
  const [title, setTitle] = useState(blog.title);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(blog.cover || null);
    const [loading, setLoading] = useState(false);
    const router=useRouter()

  const { setAlert } = useAlertStore();

  const uploadCover = async () => {
    if (!coverFile) return blog.cover;

    const formData = new FormData();
    formData.append("image", coverFile); // MUST be "image" for editorjs image tool

    const res = await fetch("http://localhost:7777/api/upload/image", {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      setAlert({
        status: true,
        message: data.message,
        severity: "error",
      });
      throw new Error("Image upload failed");
    }

    return data.file?.url;
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      return alert("Title is required");
    }

    if (!content || !content.blocks?.length) {
      return alert("Add some content first");
    }

    setLoading(true);

    try {
      const coverUrl = await uploadCover();

      const payload = {
        title: title.trim(),
        cover: coverUrl,
        content,
      };

      const res = await fetch(
        `http://localhost:7777/api/blogs/${blog._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setAlert({
        status: true,
        message: "Blog updated successfully",
        severity: "success",
      });
    } catch (err: any) {
      setAlert({
        status: true,
        message: err.message,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
      router.push(`/admin/blogs/${blog._id}`)
  };

  const handleCoverChange = (file: File | null) => {
    if (!file) {
      setCoverFile(null);
      setCoverPreview(null);
      return;
    }

    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-fit bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title..."
          className="mb-4 w-full text-2xl font-bold px-3 py-3 rounded-md border border-slate-200"
        />

        {/* Cover Upload */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-500 mb-2">
            Cover Image
          </label>

          <label className="cursor-pointer block border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition">
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                handleCoverChange(e.target.files?.[0] || null)
              }
              className="hidden"
            />
            <span className="text-gray-500">
              Click to upload cover image
            </span>
          </label>

          {coverPreview && (
            <div className="mt-4">
              <img
                src={coverPreview}
                alt="Cover Preview"
                className="rounded-lg w-full object-cover max-h-80"
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <BlogEditor
            data={blog.content}
            onChange={(d) => setContent(d)}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded bg-indigo-600 px-6 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}