"use client";

import { useState } from "react";
import BlogEditor from "@/components/createblog/BlogEditor";
import useAlertStore from "@/store/useAlertStore";
export default function CreateBlog() {
  const [content, setContent] = useState<any | null>(null);
  const [title, setTitle] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const {setAlert}=useAlertStore()
  // upload cover image first
  const uploadCover = async () => {
    if (!coverFile) return null;

    const formData = new FormData();
    formData.append("cover", coverFile);

    const res = await fetch("http://localhost:7777/api/upload/image", {
      method: "POST",
      credentials:"include",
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

    setAlert({
          status: true,
          message: data.message,
          severity: "success",
        });
    return data?.image;
     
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
      let coverUrl = null;

      if (coverFile) {
        coverUrl = await uploadCover();
      }

      const payload = {
        title: title.trim(),
        cover: coverUrl,
        content,
      };

      const res = await fetch("http://localhost:7777/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials:"include",
        body: JSON.stringify(payload),
      });
      const data=await res.json()
      if (!res.ok) {
        setAlert({
          status: true,
          message: data.message,
          severity: "error",
        });
        throw new Error(data.message);
      }

      setAlert({
          status: true,
          message: data.message,
          severity: "success",
        });

      // reset
      setTitle("");
      setContent(null);
      setCoverFile(null);
      setCoverPreview(null);
    } catch (err: any) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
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
          <BlogEditor onChange={(d) => setContent(d)} />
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