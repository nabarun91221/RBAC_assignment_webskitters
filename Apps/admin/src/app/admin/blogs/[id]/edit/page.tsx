import { cookies } from "next/headers";
import EditBlogForm from "@/components/blog/EditBlogForm";
export default async function BlogEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ unwrap params
  const { id } = await params;

  // ✅ unwrap cookies()
  const cookieStore = await cookies();

  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  const res = await fetch(
    `http://localhost:7777/api/blogs/${id}`,
    {
      headers: {
        Cookie: cookieHeader,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return <div>No blog found</div>;
  }

  const { data: blog } = await res.json();

  return <EditBlogForm blog={blog} />;
}