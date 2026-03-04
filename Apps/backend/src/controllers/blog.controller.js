import Blog from "../model/blog.model.js"
class BlogController
{
    //For everyone
    readBlogs = async (req, res) =>
    {
        try {
            const blogs = await Blog.find().populate("author","name");
            if (blogs) {
                const resPayload = blogs.map(blog =>
                {
                    return {
                        _id: blog._id,
                        title: blog.title,
                        author: blog.author.name,
                        cover: blog.cover,
                        createdAt: blog.createdAt,
                        isApproved: blog.isApproved,
                        isPublished: blog.isPublished
                    };
                });
                console.log(resPayload)
                return res.send({
                    success: true,
                    message: "blogs Found",
                    data: resPayload
                })
            } else {
                return res.status(500).send({
                    success: false,
                    message: "blogs are not found"
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: false,
                message: error.message
            })
        }
    }
    //For everyone
    readBlogsPerUser = async (req, res) =>
    {
        const userId = req.user.sub;
        try {
            const blogs = await Blog.find({ author: userId }).populate("author", "name");
            if (blogs) {
                const resPayload = blogs.map(blog =>
                {
                    return {
                        _id: blog._id,
                        title: blog.title,
                        author: blog.author.name,
                        cover: blog.cover,
                        createdAt: blog.createdAt,
                        isApproved: blog.isApproved,
                        isPublished: blog.isPublished
                    };
                });
                return res.send({
                    success: true,
                    message: "blogs Found",
                    data: resPayload
                })
            } else {
                return res.status(500).send({
                    success: false,
                    message: "blogs are not found"
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: false,
                message: error.message
            })
        }
    }
    //For everyone
    readBlogById = async (req, res) =>
    {
        const BlogId = req.params.id;
        try {
            const blog = await Blog.findById(BlogId).populate("author", "name");
            if (blog) {
                return res.send({
                    success: true,
                    message: `Blog found by id: ${BlogId}`,
                    data: blog
                })
            } else {
                return res.status(500).send({
                    success: false,
                    message: `Blog not found by id: ${BlogId}`
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: false,
                message: error.message
            })
        }
    }
    //For ADMIN and SUPERADMIN 
    createBlog = async (req, res) =>
    {
        let blogPayload = req.body;
        if (req.file) {
            blogPayload = { ...updatedFields, cover: req.file.path }
        }
        try {
            const blog = await Blog.create({ ...blogPayload, author: req.user.sub });
            if (blog) {
                return res.send({
                    success: true,
                    message: "Blog creation success",
                    data: blog
                })
            } else {
                return res.send({
                    success: false,
                    message: "no Blog",
                    data: blog
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: false,
                message: error.message
            })
        }
    }
    //For ADMIN and SUPERADMIN 
    updateBlog = async (req, res) =>
    {
        const BlogId = req.params.id;
        let updatedFields = req.body
        if (req.file) {
            updatedFields = { ...updatedFields, cover: req.file.path }
        }
        if (
            req.user.role !== "SUPERADMIN" &&
            Object.prototype.hasOwnProperty.call(updatedFields, "isApproved")
        ) {
            delete updatedFields.isApproved;
        }
        try {
            const blog = await Blog.findByIdAndUpdate(BlogId, updatedFields)
            if (blog) {
                return res.send({
                    success: true,
                    message: "Blog updation success",
                    data: blog
                })
            } else {
                return res.send({
                    success: false,
                    message: "no Blog updated",
                    data: blog
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: false,
                message: error.message
            })
        }
    }
    //For SUPERADMIN only
    deleteBlog = async (req, res) =>
    {
        const BlogId = req.params.id;
        try {
            const blog = await Blog.findByIdAndDelete(BlogId);
            if (blog) {
                return res.send({
                    success: true,
                    message: `Blog deleted by id: ${BlogId}`,
                    data: blog
                })
            } else {
                return res.status(500).send({
                    success: false,
                    message: `Blog not found and deleted by id: ${BlogId}`
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: false,
                message: error.message
            })
        }
    }
}
export default new BlogController();