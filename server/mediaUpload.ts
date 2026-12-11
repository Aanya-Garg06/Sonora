import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";

const MAX_FILE_SIZE = 40 * 1024 * 1024;

export const mediaUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: 1 },
  fileFilter: (_req, file, callback) => {
    const allowed =
      file.mimetype.startsWith("audio/") ||
      file.mimetype.startsWith("image/") ||
      file.mimetype === "application/octet-stream";
    if (!allowed) {
      callback(new Error("Only audio and image files are allowed."));
      return;
    }
    callback(null, true);
  },
});

export async function persistUploadedMedia(file: Express.Multer.File): Promise<{
  url: string;
  storageProvider: "cloudinary" | "local";
  publicId?: string;
}> {
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || "").trim();
  const apiKey = (process.env.CLOUDINARY_API_KEY || "").trim();
  const apiSecret = (process.env.CLOUDINARY_API_SECRET || "").trim();

  if (cloudName && apiKey && apiSecret) {
    cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret });
    const uploaded = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "sonora", resource_type: "auto", public_id: `media-${crypto.randomUUID()}` },
        (error, result) => {
          if (error || !result) {
            reject(error || new Error("Cloudinary did not return an upload result."));
            return;
          }
          resolve({ secure_url: result.secure_url, public_id: result.public_id });
        }
      );
      Readable.from(file.buffer).pipe(stream);
    });
    return { url: uploaded.secure_url, storageProvider: "cloudinary", publicId: uploaded.public_id };
  }

  const uploadDir = path.resolve(process.cwd(), "data", "uploads");
  fs.mkdirSync(uploadDir, { recursive: true });
  const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, "").slice(0, 10) || ".bin";
  const filename = `sonora-${crypto.randomUUID()}${ext}`;
  fs.writeFileSync(path.join(uploadDir, filename), file.buffer);
  return { url: `/uploads/${filename}`, storageProvider: "local" };
}
