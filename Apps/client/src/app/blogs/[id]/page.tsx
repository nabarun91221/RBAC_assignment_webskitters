import { cookies } from "next/headers";
import EditorRenderer from "@/components/editorRenderrer";
import {
  Divider,
  Typography,
  Card,
  CardMedia,
  Box,
  Container,
} from "@mui/material";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function BlogDetailsPage({ params }: Props) {
  // ✅ unwrap params (Next 16 requirement)
  const { id } = await params;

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
    return <div>Blog not found</div>;
  }

  const { data: blog } = await res.json();

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <Card sx={{ position: "relative", borderRadius: 3, overflow: "hidden" }}>
        <CardMedia
          component="img"
          image={blog.cover}
          alt={blog.title}
          sx={{
            width: "100%",
            height: 420,
            objectFit: "cover",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.85), transparent)",
            p: 4,
          }}
        >
          <Typography
            variant="h3"
            sx={{ color: "#fff", fontWeight: 700 }}
          >
            {blog.title}
          </Typography>
        </Box>
      </Card>

      <Divider sx={{ my: 5 }} />

      <Box
        sx={{
          fontSize: "1.1rem",
          lineHeight: 1.8,
          color: "#1f2937",
        }}
      >
        <EditorRenderer content={blog.content} />
      </Box>
    </div>
  );
}