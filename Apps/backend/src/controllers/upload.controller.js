class UploadController
{
    uploadSingleImage = async (req, res) =>
    {
        if (!req.file) return res.send({
            success: false,
            message: "req doesn't have the image file"
        })
        return res.send({
            success: true,
            message: "file uploaded successfully",
            image: req.file.path
        })
    }
    uploadSingleImageForEditor = async (req, res) =>
    {
        try {

            const imageUrl = req.file.path;

            return res.status(200).json({
                success: 1,
                file: {
                    url: imageUrl,
                },
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                success: 0,
                message: "Upload failed",
            });
        }
    }
}
export default new UploadController();