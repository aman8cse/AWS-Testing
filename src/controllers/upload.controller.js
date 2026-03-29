import { uploadToS3 } from "../services/s3.service.js";

export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ 
                message: "No file uploaded" 
            });
        }

        const result = await uploadToS3(req.file);

        res.status(200).json({
            message: "File uploaded successfully",
            data: result,
        });

    } catch (error) {
        // Handle multer errors
        if (error.message.includes('File type') || error.message.includes('LIMIT_FILE_SIZE')) {
            return res.status(400).json({
                message: error.message || "File validation failed",
                error: error.message,
            });
        }

        // Handle S3 errors
        res.status(500).json({
            message: "Upload failed",
            error: error.message,
        });
    }
}