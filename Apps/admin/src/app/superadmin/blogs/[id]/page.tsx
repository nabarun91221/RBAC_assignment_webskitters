import { cookies } from "next/headers";
import EditorRenderer from "@/components/blog/editorRenderrer";
import { Divider, Typography, Card, CardMedia, Box, Stack, Button,} from "@mui/material";
import BlogActions from "@/components/blog/BlogActions";
export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
 
  const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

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
      return <div>{<>no blogs found</>}</div>;
  }

    const { data: blog } = await res.json();


  return (
      <div>
       
  <Card sx={{ position: "relative", borderRadius: 3, overflow: "hidden" }}>
              
    {/* Image */}
    <CardMedia
      component="img"
      image={blog.cover}
      alt={blog.title}
      sx={{
        width: "100%",
        height: 400,
        objectFit: "cover",
      }}
    />

    {/* Overlay */}
    <Box
      sx={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "linear-gradient(to top, rgba(0,0,0,1), transparent)",
        padding: 3,
        
                  }}
    >
      <Typography
        variant="h1"
        sx={{ color: "#fff", fontWeight: "bold" }}
      >
        {blog.title}
      </Typography>
    </Box>

  </Card>

  <Divider sx={{ my: 3 }} />

          <EditorRenderer content={blog.content} />
          <BlogActions blogId={blog._id} isApproved={blog.isApproved} isPublished={blog.isPublished} />
</div>
  );
}