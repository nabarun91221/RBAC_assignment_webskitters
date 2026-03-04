import React from 'react'
import { Card, Box, CardContent, Typography, IconButton, CardMedia, } from '@mui/material'
interface Blog {
    _id: string;
    title: string;
    author?: string;
    cover: string;
    createdAt: string;
    isApproved: boolean;
    isPublished: boolean
}

const BlogCard = (props: Blog) => {
    return (
        <Card sx={{
            display: "flex",
            margin: "10px",
            transition: "0.2s ease",
            cursor: "pointer",

            "&:hover": {
                transform: "scale(1.006)",
                boxShadow: 6,
            },
        }}>
            <CardMedia
                component="img"
                image={props.cover}
                alt={props.title}
                sx={{
                    width: 180,          // fixed width
                    height: 140,         // fixed height
                    objectFit: "cover",  // crop properly
                    borderRadius: 2
                }}
            />

            <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <CardContent sx={{ flex: "1 0 auto" }}>
                    <Typography component="div" variant="h6">
                        {props.title}
                    </Typography>

                    <Typography
                        variant="subtitle2"
                        sx={{ color: "text.secondary" }}
                    >
                        {props.author}
                    </Typography>
                </CardContent>

                {/* Status badges (subtle) */}
        <div className="m-4 flex gap-2 text-xs uppercase tracking-wide">
          {!props.isApproved && (
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full">
              Pending Approval
            </span>
          )}
          {props.isApproved && !props.isPublished && (
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
              Approved
            </span>
          )}
          {props.isPublished && (
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
              Published
            </span>
          )}
        </div>
            </Box>
        </Card>
    )
}

export default BlogCard;