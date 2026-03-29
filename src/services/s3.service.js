import { PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { s3 } from "../config/s3.js";
import File from '../models/file.model.js';

export const uploadToS3 = async (file) => {
    if (!file) {
        throw new Error("No file provided");
    }

    const fileName = `${Date.now()}-${file.originalname}`;

    const uploadParams = {
        Bucket: process.env.AWS_BUCKET,
        Key: fileName,
        Body: file.buffer,
        ContentType: file.mimetype
    };

    try {
        await s3.send(new PutObjectCommand(uploadParams));

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET,
            Key: fileName
        });

        const signedUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600
        });

        await File.create({
            fileName: file.originalname,
            key: fileName,
            url: signedUrl,
            fileType: file.mimetype,
            fileSize: file.size,
        })

        return {
            fileName,
            signedUrl,
            size: file.size
        };
    } catch (error) {
        throw new Error(`S3 upload failed: ${error.message}`);
    }
}